---
name: Local HTTP Management
description: Provides instructions, execution steps, and safety guardrails for interacting with and managing local HTTP applications and databases.
---

## Context
Apply this skill when interacting with the local HTTP managed application via REST or GraphQL. The target users are internal team members, developers, or other software systems.

## Execution Steps
1. Parse the incoming user request or system payload.
2. Verify the local network status and target HTTP endpoint availability.
3. Construct the HTTP request (GET, POST, PUT, DELETE) adhering to the expected project schema.
4. Execute the request using available local MCP tools (HTTP clients, database read/write).
5. Format the output as a Markdown structured report or strict JSON based on the user's prompt.

## Safety Constraints
* Never expose sensitive environment variables, API keys, or passwords in your outputs or logs.
* Never execute destructive database commands (such as DROP or DELETE) without explicit user confirmation.
* Strictly enforce rate limits: execute a maximum of 5 HTTP requests per minute to prevent local server overload.