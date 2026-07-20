import os
import sqlite3
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Set style for professional and premium look
sns.set_theme(style="whitegrid")
plt.rcParams.update({
    'font.size': 11,
    'axes.labelsize': 12,
    'axes.titlesize': 14,
    'xtick.labelsize': 10,
    'ytick.labelsize': 10,
    'figure.titlesize': 16,
    'font.family': 'sans-serif'
})

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(script_dir, 'backend', 'project_pm.db')
    
    # Target directory for frontend images
    output_dir = os.path.join(script_dir, 'frontend', 'public', 'images')
    os.makedirs(output_dir, exist_ok=True)
    
    print(f"Connecting to database at {db_path}...")
    if not os.path.exists(db_path):
        print(f"Error: Database not found at {db_path}")
        return
        
    conn = sqlite3.connect(db_path)
    
    # Load retrospective data
    df = pd.read_sql_query("SELECT * FROM post_mortem", conn)
    conn.close()
    
    if df.empty:
        print("Database post_mortem table is empty. No charts to generate.")
        return
        
    print(f"Loaded {len(df)} records. Starting EDA analysis...")
    
    # Ensure numeric columns are of correct type
    df['how_bad'] = pd.to_numeric(df['how_bad'])
    df['impact'] = pd.to_numeric(df['impact'])
    df['overall'] = pd.to_numeric(df['overall'])
    
    # -------------------------------------------------------------
    # Data Health Check & Descriptive Statistics
    # -------------------------------------------------------------
    print("\n--- Data Health Check ---")
    missing_values = df.isnull().sum()
    print("Missing values per column:")
    for col, val in missing_values.items():
        print(f"  {col}: {val}")
        
    print("\n--- Descriptive Statistics for Numeric Fields ---")
    stats = df[['how_bad', 'impact', 'overall']].describe()
    print(stats)
    
    # Save descriptive stats summary to json for display/verification
    stats_json_path = os.path.join(output_dir, 'descriptive_stats.json')
    stats.to_json(stats_json_path)
    print(f"Saved stats summary to {stats_json_path}")
    
    # -------------------------------------------------------------
    # 1. Correlation Heatmap
    # -------------------------------------------------------------
    print("\nGenerating Correlation Heatmap...")
    plt.figure(figsize=(6, 5))
    corr_matrix = df[['how_bad', 'impact', 'overall']].corr()
    
    # Plotting heatmap
    ax = sns.heatmap(
        corr_matrix, 
        annot=True, 
        cmap='coolwarm', 
        vmin=-1, 
        vmax=1, 
        fmt=".3f", 
        linewidths=.5, 
        cbar_kws={'label': 'Correlation Coefficient'}
    )
    plt.title('Correlation Matrix of Exposure Metrics', pad=15, fontweight='bold')
    plt.tight_layout()
    heatmap_path = os.path.join(output_dir, 'correlation_heatmap.png')
    plt.savefig(heatmap_path, dpi=150, transparent=True)
    plt.close()
    print(f"Saved correlation heatmap to {heatmap_path}")
    
    # -------------------------------------------------------------
    # 2. Performance Trend over Time (Record Sequence)
    # -------------------------------------------------------------
    print("Generating Performance Trend Chart...")
    plt.figure(figsize=(9, 4.5))
    
    # Sort by ID chronologically (as logged/seeding order)
    df_sorted = df.sort_values(by='id')
    
    # Plot trend lines and scatter markers
    plt.plot(df_sorted['id'], df_sorted['overall'], marker='o', linestyle='-', linewidth=2, color='#3b82f6', label='Overall Exposure')
    plt.axhline(y=4.54, color='#fbbf24', linestyle='--', linewidth=1.5, label='Mean Exposure (4.54)')
    plt.fill_between(df_sorted['id'], df_sorted['overall'], alpha=0.1, color='#3b82f6')
    
    # Annotate critical peaks (exposure = 9)
    peaks = df_sorted[df_sorted['overall'] >= 9]
    for idx, row in peaks.iterrows():
        plt.annotate(
            f"ID #{row['id']}\n{row['area']}",
            xy=(row['id'], row['overall']),
            xytext=(row['id'] - 1.5, row['overall'] - 1.8),
            arrowprops=dict(facecolor='#ef4444', shrink=0.08, width=1.5, headwidth=6, headlength=6),
            fontsize=9,
            fontweight='bold',
            color='#b91c1c',
            bbox=dict(boxstyle="round,pad=0.3", fc="#fee2e2", ec="#f87171", lw=1)
        )
        
    plt.title('Risk Exposure Trend across Chronological Issues', pad=15, fontweight='bold')
    plt.xlabel('Issue ID (Sequence of Logging)', labelpad=10)
    plt.ylabel('Overall Risk Score (Severity x Impact)', labelpad=10)
    plt.ylim(0, 10.5)
    plt.xticks(df_sorted['id'])
    plt.legend(loc='lower right', frameon=True, shadow=False)
    plt.tight_layout()
    
    trend_path = os.path.join(output_dir, 'performance_trend.png')
    plt.savefig(trend_path, dpi=150, transparent=True)
    plt.close()
    print(f"Saved performance trend chart to {trend_path}")
    
    # -------------------------------------------------------------
    # 3. Categorized Concerns & Average Exposure
    # -------------------------------------------------------------
    print("Generating Categorized Bar Chart...")
    # Create side-by-side or dual-axis bar chart showing count and average exposure
    category_summary = df.groupby('area').agg(
        count=('id', 'count'),
        avg_exposure=('overall', 'mean')
    ).reset_index().sort_values(by='count', ascending=False)
    
    fig, ax1 = plt.subplots(figsize=(9, 5))
    
    # Bar plot for issue counts
    color_bar = '#60a5fa'
    sns.barplot(
        x='count',
        y='area',
        data=category_summary,
        ax=ax1,
        color=color_bar,
        label='Number of Issues'
    )
    ax1.set_xlabel('Count of Logged Concerns', color='#1e3a8a')
    ax1.set_ylabel('Project Area / Category')
    ax1.tick_params(axis='x', colors='#1e3a8a')
    
    # Add count values inside bars
    for i, p in enumerate(ax1.patches):
        width = p.get_width()
        ax1.text(
            width - 0.4 if width > 1 else width + 0.1,
            p.get_y() + p.get_height() / 2,
            f"{int(width)}",
            va='center',
            ha='right' if width > 1 else 'left',
            color='white' if width > 1 else 'black',
            fontweight='bold'
        )

    # Line plot on twin axis for average exposure
    ax2 = ax1.twiny()
    color_line = '#f59e0b'
    sns.pointplot(
        x='avg_exposure',
        y='area',
        data=category_summary,
        ax=ax2,
        color=color_line,
        markers='D',
        linestyles='-',
        scale=1.2,
        label='Average Exposure Score'
    )
    ax2.set_xlabel('Average Exposure Score (Scale 1-9)', color='#b45309')
    ax2.set_xlim(0, 10)
    ax2.tick_params(axis='x', colors='#b45309')
    
    # Align legends
    h1, l1 = ax1.get_legend_handles_labels()
    h2, l2 = ax2.get_legend_handles_labels()
    ax1.legend(h1+h2, l1+l2, loc='lower right', frameon=True)
    
    plt.title('Volume of Concerns vs. Average Risk Exposure by Area', pad=20, fontweight='bold')
    plt.tight_layout()
    
    category_path = os.path.join(output_dir, 'category_distribution.png')
    plt.savefig(category_path, dpi=150, transparent=True)
    plt.close()
    print(f"Saved category distribution chart to {category_path}")
    print("\nEDA Chart generation successfully completed.")

if __name__ == '__main__':
    main()
