#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: |
  Build a vintage retro Indian aesthetic portfolio for Elina Arora (CS student at TIET).
  Frontend done with mock data (Vintage Maharani collage style). Now wiring real backend:
   1) Persist contact-form submissions in MongoDB.
   2) Atomic visitor-counter on hero increment + read.

backend:
  - task: "POST /api/contact - Save contact form submissions"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Added ContactCreate (EmailStr validation) and ContactMessage models. POST inserts into 'contact_messages' collection with uuid id and ISO datetime. Returns saved doc."
        - working: true
          agent: "testing"
          comment: "✅ All validation tests passed: (1) Valid payload returns 200 with correct id/name/email/message/created_at fields, UUID format validated, ISO datetime format confirmed. (2) Missing message field returns 422. (3) Invalid email 'notanemail' returns 422. (4) Empty name returns 422. EmailStr validation working correctly."

  - task: "GET /api/contact/messages - List all contact messages"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Returns all contact messages sorted by created_at desc, _id excluded."
        - working: true
          agent: "testing"
          comment: "✅ Endpoint working correctly: Returns list with all required fields (id, name, email, message, created_at). Messages sorted by created_at desc (newest first) verified. Test message from POST /api/contact found in list."

  - task: "POST /api/views/increment - Atomic visitor counter increment"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Uses find_one_and_update with $inc + upsert + return_document=AFTER on site_stats {_id: 'views'}. Returns {views: int}."
        - working: true
          agent: "testing"
          comment: "✅ Atomic increment verified: First call returned views count, second call incremented by exactly +1. Returns {views: int} as expected. Upsert and atomic increment working correctly."

  - task: "GET /api/views - Read current view count"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Returns {views: int}, defaults to 0 if missing."
        - working: true
          agent: "testing"
          comment: "✅ Endpoint working correctly: Returns {views: int} matching the last increment value from POST /api/views/increment."

frontend:
  - task: "Contact form -> POST /api/contact"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/components/site/Contact.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Replaced localStorage mock with axios POST. Toast on success/failure. Will be tested manually unless user requests automated frontend test."

  - task: "Hero visitor counter -> POST /api/views/increment"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/components/site/Hero.jsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Removed localStorage. Calls POST /views/increment on mount, falls back to '—' on failure."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 2
  run_ui: false

test_plan:
  current_focus: []
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    - agent: "main"
      message: |
        Backend implemented for portfolio. Please test the four new endpoints under /api:
        1. POST /api/contact with valid {name, email, message} → expect 200 + saved doc with id/created_at.
        2. POST /api/contact with missing fields or bad email → expect 422.
        3. GET /api/contact/messages → list newest first; should include the message inserted in step 1.
        4. POST /api/views/increment called twice → views count must increase by exactly 1 each call.
        5. GET /api/views → equals last increment value.
        Use REACT_APP_BACKEND_URL from /app/frontend/.env (do not hardcode). Existing /api/status endpoints should continue to work (regression).
    - agent: "testing"
      message: |
        ✅ ALL BACKEND TESTS PASSED (11/11)
        
        Tested all endpoints using REACT_APP_BACKEND_URL (https://vintage-maharani.preview.emergentagent.com/api):
        
        Contact Form Endpoints:
        • POST /api/contact - Valid payload ✅
        • POST /api/contact - Missing field validation (422) ✅
        • POST /api/contact - Invalid email validation (422) ✅
        • POST /api/contact - Empty name validation (422) ✅
        • GET /api/contact/messages - List with sorting ✅
        
        Views Counter Endpoints:
        • POST /api/views/increment - Atomic increment ✅
        • GET /api/views - Read count ✅
        
        Regression Tests:
        • GET /api/ - Hello World ✅
        • POST /api/status - Status check creation ✅
        • GET /api/status - Status check retrieval ✅
        
        All validation, data persistence, atomic operations, and regression endpoints working correctly. No issues found.
