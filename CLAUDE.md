CLAUDE.md
This file provides guidance to Claude Code when working with this Ralph-technique driven repository.
Project: Tic Tac Toe Web App
Building a complete tic-tac-toe web application using the Ralph Wiggum autonomous coding technique.
Ralph Technique Rules

ONE TASK PER LOOP: Choose single most important item from @fix_plan.md
SEARCH FIRST: Always search codebase before implementing (don't assume not implemented)
FULL IMPLEMENTATIONS: No placeholders or minimal implementations
TEST IMMEDIATELY: Run tests after each implementation
UPDATE TRACKING: Update @fix_plan.md when tasks complete

Key Ralph Files

@fix_plan.md - Priority task list (Ralph's todo)
@specs/ - Technical specifications directory
@AGENT.md - Build instructions and learnings
PROMPT.md - Core Ralph loop instructions

Tech Stack

Backend: Node.js + Express serving localhost:3000
Frontend: Vanilla HTML/CSS/JavaScript
Testing: Jest for backend, manual for frontend
Storage: In-memory game state (no database)

Git Repository

Remote: https://github.com/HavamalMomenty/ClaudeCode.git
Commit after each successful implementation
Push changes to track Ralph's progress

Development Commands

npm start - Start server on localhost:3000
npm test - Run tests
npm run dev - Development with auto-reload
npm install - Install dependencies

Ralph Subagent Guidelines

Use multiple subagents for file operations and searching
Use only 1 subagent for build/test operations (avoid backpressure)
Update @fix_plan.md and @AGENT.md using subagents

Project Goal
Complete localhost-served tic-tac-toe web UI with:

3x3 game board
Two-player gameplay (X and O)
Win/draw detection
Game reset functionality
RESTful API backend

Ralph Status
Ready for autonomous loop execution. Follow PROMPT.md instructions for each iteration.