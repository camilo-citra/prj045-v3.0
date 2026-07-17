import os
import re
import json

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    config_path = os.path.join(script_dir, 'reference_config.json')
    readme_path = os.path.join(script_dir, 'README.md')

    if not os.path.exists(config_path):
        print(f"Error: Configuration file not found at {config_path}")
        return

    with open(config_path, 'r', encoding='utf-8') as f:
        config = json.load(f)

    ref_project_path = config.get('reference_project_path')
    if not ref_project_path:
        print("Error: 'reference_project_path' not set in config.")
        return

    # Check for post_mortem.md location
    post_mortem_paths = [
        os.path.join(ref_project_path, 'Wiki', 'post_mortem.md'),
        os.path.join(ref_project_path, 'post_mortem.md')
    ]
    post_mortem_path = None
    for p in post_mortem_paths:
        if os.path.exists(p):
            post_mortem_path = p
            break

    if not post_mortem_path:
        print(f"Error: post_mortem.md not found under reference project path: {ref_project_path}")
        return

    print(f"Reading post_mortem.md from: {post_mortem_path}")
    with open(post_mortem_path, 'r', encoding='utf-8') as f:
        pm_content = f.read()

    # Parse post_mortem.md items
    items = []
    # Split by level 2 headers for Area/Category
    areas = pm_content.split('\n## ')
    for area_block in areas:
        lines = area_block.split('\n')
        if not lines:
            continue
        area_name = lines[0].strip('# \r\t')
        # Skip intro text blocks (e.g. before the first actual category or header)
        if area_name.lower().startswith('post mortem') or not area_name:
            continue
            
        # Split items in this area by level 3 headers
        item_blocks = area_block.split('\n### ')
        for item_block in item_blocks[1:]:
            item_lines = item_block.split('\n')
            title = item_lines[0].strip()
            
            data = {
                'area': area_name,
                'title': title,
                'description': '',
                'root_causes': '',
                'proposed_measures': '',
                'action_item': '',
                'accountable': '',
                'status': ''
            }
            
            for line in item_lines:
                line_clean = line.strip()
                if not line_clean:
                    continue
                # Extract clean field value by stripping list prefix and bold label
                m_desc = re.match(r'^\s*[-*]\s+\*\*Description\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_root = re.match(r'^\s*[-*]\s+\*\*Assumed Root Causes\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_prop = re.match(r'^\s*[-*]\s+\*\*Proposed Measures \(Prevention\)\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_action = re.match(r'^\s*[-*]\s+\*\*Specific Action Item\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_acc = re.match(r'^\s*[-*]\s+\*\*Accountable Person\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_status_1 = re.match(r'^\s*[-*]\s+\*\*Action Item Status\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                m_status_2 = re.match(r'^\s*[-*]\s+\*\*Status\*\*:\s*(.*)', line_clean, re.IGNORECASE)
                
                if m_desc:
                    data['description'] = m_desc.group(1).strip()
                elif m_root:
                    data['root_causes'] = m_root.group(1).strip()
                elif m_prop:
                    data['proposed_measures'] = m_prop.group(1).strip()
                elif m_action:
                    data['action_item'] = m_action.group(1).strip()
                elif m_acc:
                    data['accountable'] = m_acc.group(1).strip()
                elif m_status_1:
                    data['status'] = m_status_1.group(1).strip()
                elif m_status_2:
                    data['status'] = m_status_2.group(1).strip()
                    
            items.append(data)

    print(f"Parsed {len(items)} post-mortem concern items.")

    # Format items to markdown table
    table_lines = [
        "| Area / Category | Issue / Concern | Root Cause / Context | Prev. Measure / Status | Accountable |",
        "| :--- | :--- | :--- | :--- | :--- |"
    ]

    for item in items:
        area = f"**{item['area']}**"
        
        # Parse Description for Concern & Context
        desc = item['description']
        m_title = re.match(r'^\*\*([^*.]+?)\.?\*\*\s*(.*)', desc)
        if m_title:
            concern = m_title.group(1).strip()
            context_extracted = m_title.group(2).strip()
        else:
            concern = desc if desc else item['title']
            # Remove date suffix if present in concern (e.g. "*(2026-04-07)*")
            concern = re.sub(r'\s*\*\(\d{4}-\d{2}-\d{2}\)\*', '', concern).strip()
            context_extracted = ""

        # Remove trailing periods/punctuation from concern if they are bold header style
        concern = concern.replace('**', '').strip()
        
        # Root Cause / Context
        root_cause = item['root_causes']
        if not root_cause:
            root_cause = context_extracted if context_extracted else "-"
        # Clean any trailing pipes or bold markdown
        root_cause = root_cause.replace('**', '').strip(' |')
        if not root_cause:
            root_cause = "-"

        # Prev. Measure / Status
        status_clean = item['status'].replace('**', '').strip()
        # Clean minutes links
        status_clean = re.sub(r'\*?\(\[Raw Minutes\]\(.*?\)\)\*?', '', status_clean).strip()
        
        if any(x in status_clean.lower() for x in ['resolved', 'done', 'closed']):
            prev_measure = "**Resolved**"
        elif item['proposed_measures']:
            prev_measure = item['proposed_measures'].replace('**', '').strip(' |')
        elif item['action_item']:
            action_clean = re.sub(r'\*?\(\[Raw Minutes\]\(.*?\)\)\*?', '', item['action_item']).strip()
            action_clean = action_clean.replace('**', '').strip(' |')
            if status_clean and status_clean.lower() != 'pending':
                prev_measure = f"{action_clean} ({status_clean})"
            else:
                prev_measure = f"{action_clean} (Pending)"
        else:
            prev_measure = status_clean if status_clean else "Pending"
            
        accountable = item['accountable'].replace('**', '').strip()
        if not accountable:
            accountable = "-"

        # Escape pipes in markdown table cells
        area = area.replace('|', '\\|')
        concern = concern.replace('|', '\\|')
        root_cause = root_cause.replace('|', '\\|')
        prev_measure = prev_measure.replace('|', '\\|')
        accountable = accountable.replace('|', '\\|')

        table_lines.append(f"| {area} | {concern} | {root_cause} | {prev_measure} | {accountable} |")

    table_md = "\n".join(table_lines)

    # Fetch dynamic date range of meetings from SQLite database
    start_date = "2025-12-11"
    end_date = "2026-04-08"
    db_path = os.path.join(ref_project_path, 'project_pm.db')
    if os.path.exists(db_path):
        try:
            import sqlite3
            conn = sqlite3.connect(db_path)
            c = conn.cursor()
            c.execute("SELECT MIN(meeting_date), MAX(meeting_date) FROM meetings")
            min_date, max_date = c.fetchone()
            if min_date and max_date:
                start_date = min_date
                end_date = max_date
                print(f"Fetched dynamic date range from DB: {start_date} to {end_date}")
            conn.close()
        except Exception as e:
            print(f"Warning: Could not fetch dynamic date range from DB: {e}")

    # Read and update README.md
    if not os.path.exists(readme_path):
        print(f"Error: README.md not found at {readme_path}")
        return

    with open(readme_path, 'r', encoding='utf-8') as f:
        readme_content = f.read()

    # 1. Replace the concerns table section
    pattern_concerns = r'(<!-- START_CONCERNS -->).*?(<!-- END_CONCERNS -->)'
    if re.search(pattern_concerns, readme_content, re.DOTALL):
        readme_content = re.sub(
            pattern_concerns,
            f"\\1\n{table_md}\n\\2",
            readme_content,
            flags=re.DOTALL
        )
        print("Updated Summary of Major Concerns table in README.md")

    # 2. Update dynamic date range
    pattern_dates = r'(<!-- START_DATES -->).*?(<!-- END_DATES -->)'
    if re.search(pattern_dates, readme_content, re.DOTALL):
        readme_content = re.sub(
            pattern_dates,
            f"\\1`{start_date}` to `{end_date}`\\2",
            readme_content,
            flags=re.DOTALL
        )
        print(f"Updated dynamic meeting date range to: {start_date} to {end_date}")
    else:
        # Fallback if comment markers are somehow missing (e.g. if the user deleted them)
        pattern_fallback = r'(### Summary of Major Concerns\n\n).*?(\n---)'
        if re.search(pattern_fallback, readme_content, re.DOTALL):
            readme_content = re.sub(
                pattern_fallback,
                f"\\1<!-- START_CONCERNS -->\n{table_md}\n<!-- END_CONCERNS -->\\2",
                readme_content,
                flags=re.DOTALL
            )
            print("Updated concerns table via fallback pattern in README.md")
        else:
            print("Error: Could not find concerns table section in README.md")

    # 2. Update ecosystem links
    project_dir_name = os.path.basename(os.path.normpath(ref_project_path))
    # Escape file URL scheme
    file_url = f"file://{ref_project_path.replace(' ', '%20')}"
    new_link_item = f"* **[{project_dir_name}]({file_url})**: The active development environment running the React + Vite frontend application dashboard."

    pattern_link = r'(<!-- START_REF_LINK -->).*?(<!-- END_REF_LINK -->)'
    if re.search(pattern_link, readme_content, re.DOTALL):
        readme_content = re.sub(
            pattern_link,
            f"\\1\n{new_link_item}\n\\2",
            readme_content,
            flags=re.DOTALL
        )
        print(f"Updated ecosystem link for project '{project_dir_name}' in README.md")
    else:
        print("Warning: Could not find ecosystem link section in README.md")

    # Save README.md
    with open(readme_path, 'w', encoding='utf-8') as f:
        f.write(readme_content)
    print("README.md saved successfully.")

if __name__ == '__main__':
    main()
