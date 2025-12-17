#!/bin/bash

# Script to create 121 AI-powered application repositories
# Prerequisites: GitHub CLI (gh) must be installed and authenticated
# Usage: ./create_repositories.sh [--dry-run] [--private]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Parse arguments
DRY_RUN=false
VISIBILITY="public"

while [[ $# -gt 0 ]]; do
    case $1 in
        --dry-run)
            DRY_RUN=true
            shift
            ;;
        --private)
            VISIBILITY="private"
            shift
            ;;
        *)
            echo "Unknown option: $1"
            echo "Usage: $0 [--dry-run] [--private]"
            exit 1
            ;;
    esac
done

# Check if gh is installed
if ! command -v gh &> /dev/null; then
    echo -e "${RED}Error: GitHub CLI (gh) is not installed.${NC}"
    echo "Install it from: https://cli.github.com/"
    exit 1
fi

# Check if authenticated
if ! gh auth status &> /dev/null; then
    echo -e "${RED}Error: Not authenticated with GitHub CLI.${NC}"
    echo "Run: gh auth login"
    exit 1
fi

echo -e "${GREEN}Creating 121 AI-Powered Application Repositories${NC}"
echo "Visibility: $VISIBILITY"
if [ "$DRY_RUN" = true ]; then
    echo -e "${YELLOW}DRY RUN MODE - No repositories will be created${NC}"
fi
echo ""

# Counter for progress
TOTAL=121
CURRENT=0
FAILED=0

# Function to create a repository
create_repo() {
    local name=$1
    local description=$2
    CURRENT=$((CURRENT + 1))

    echo -e "[${CURRENT}/${TOTAL}] ${YELLOW}Creating:${NC} $name"

    if [ "$DRY_RUN" = true ]; then
        echo "  Would create: gh repo create $name --$VISIBILITY --description \"$description\""
        return 0
    fi

    if gh repo create "$name" --"$VISIBILITY" --description "$description" 2>/dev/null; then
        echo -e "  ${GREEN}✓ Created successfully${NC}"
        return 0
    else
        echo -e "  ${RED}✗ Failed to create${NC}"
        FAILED=$((FAILED + 1))
        return 1
    fi
}

# Personal Productivity (20)
echo -e "\n${GREEN}=== Personal Productivity (20) ===${NC}"
create_repo "ai-task-prioritizer" "Smart task ranking based on urgency and importance"
create_repo "smart-calendar-assistant" "AI calendar optimization and scheduling"
create_repo "focus-time-optimizer" "Distraction-free work session manager"
create_repo "meeting-notes-summarizer" "Auto-generate meeting summaries"
create_repo "email-smart-filter" "Intelligent email categorization"
create_repo "daily-routine-planner" "Personalized routine suggestions"
create_repo "habit-tracker-ai" "Smart habit formation coaching"
create_repo "goal-progress-analyzer" "Track and predict goal completion"
create_repo "time-block-suggester" "Optimal time blocking recommendations"
create_repo "energy-level-tracker" "Monitor and optimize daily energy"
create_repo "decision-helper-ai" "Multi-criteria decision making tool"
create_repo "procrastination-buster" "Identify and overcome delays"
create_repo "work-life-balance-coach" "Balance monitoring and tips"
create_repo "context-switching-minimizer" "Reduce productivity loss"
create_repo "smart-reminder-system" "Context-aware reminders"
create_repo "personal-wiki-organizer" "Auto-organize knowledge base"
create_repo "reading-list-curator" "Smart article recommendations"
create_repo "note-connection-finder" "Link related notes automatically"
create_repo "thought-to-task-converter" "Voice thoughts to actionable tasks"
create_repo "morning-briefing-generator" "Personalized daily briefing"

# Financial Management (7)
echo -e "\n${GREEN}=== Financial Management (7) ===${NC}"
create_repo "budget-optimizer-ai" "Intelligent budget allocation and optimization"
create_repo "expense-categorizer" "Automatic expense classification and insights"
create_repo "investment-portfolio-analyzer" "AI-driven portfolio recommendations"
create_repo "bill-payment-predictor" "Predict and schedule upcoming bills"
create_repo "savings-goal-helper" "Personalized savings strategies"
create_repo "financial-health-scorer" "Comprehensive financial wellness assessment"
create_repo "subscription-manager-ai" "Track and optimize recurring subscriptions"

# Health & Wellness (8)
echo -e "\n${GREEN}=== Health & Wellness (8) ===${NC}"
create_repo "symptom-tracker-ai" "Track symptoms and identify patterns"
create_repo "medication-reminder-smart" "Intelligent medication scheduling"
create_repo "workout-plan-generator" "Personalized fitness routines"
create_repo "sleep-quality-analyzer" "Sleep pattern analysis and improvement tips"
create_repo "stress-level-monitor" "Real-time stress detection and management"
create_repo "hydration-reminder-ai" "Smart water intake tracking"
create_repo "mental-health-journal" "AI-powered mood tracking and insights"
create_repo "posture-correction-coach" "Computer vision posture monitoring"

# Home & Lifestyle (7)
echo -e "\n${GREEN}=== Home & Lifestyle (7) ===${NC}"
create_repo "smart-home-optimizer" "Optimize smart home device automation"
create_repo "maintenance-schedule-ai" "Predictive home maintenance reminders"
create_repo "grocery-list-generator" "AI-powered shopping list creation"
create_repo "declutter-assistant" "Guided minimalism and organization"
create_repo "plant-care-reminder" "Personalized plant watering schedules"
create_repo "energy-usage-optimizer" "Reduce home energy consumption"
create_repo "chore-rotation-scheduler" "Fair household task distribution"

# Communication (7)
echo -e "\n${GREEN}=== Communication (7) ===${NC}"
create_repo "message-tone-analyzer" "Analyze and improve message sentiment"
create_repo "conversation-summarizer" "Summarize long chat threads"
create_repo "meeting-scheduler-ai" "Find optimal meeting times across time zones"
create_repo "email-response-generator" "Smart email reply suggestions"
create_repo "language-simplifier" "Convert complex text to simple language"
create_repo "sentiment-checker" "Check emotional tone before sending"
create_repo "translation-context-keeper" "Context-aware multilingual translation"

# Learning & Development (8)
echo -e "\n${GREEN}=== Learning & Development (8) ===${NC}"
create_repo "learning-path-creator" "Personalized skill development roadmaps"
create_repo "flashcard-generator-ai" "Auto-generate study flashcards from content"
create_repo "study-schedule-optimizer" "Optimize study sessions using spaced repetition"
create_repo "concept-explainer" "Simplify complex topics with examples"
create_repo "quiz-generator-smart" "Generate practice quizzes from materials"
create_repo "progress-tracker-learning" "Track and visualize learning progress"
create_repo "resource-recommender-edu" "Curate learning resources based on goals"
create_repo "peer-study-matcher" "Connect learners with similar goals"

# Shopping & Commerce (6)
echo -e "\n${GREEN}=== Shopping & Commerce (6) ===${NC}"
create_repo "price-tracker-ai" "Track prices and predict best time to buy"
create_repo "product-comparison-engine" "Compare products across multiple factors"
create_repo "review-analyzer" "Summarize product reviews with sentiment analysis"
create_repo "wardrobe-manager-ai" "Track clothing and suggest outfit combinations"
create_repo "deal-finder-smart" "Find best deals based on purchase history"
create_repo "gift-recommendation-engine" "Personalized gift suggestions"

# Travel (7)
echo -e "\n${GREEN}=== Travel (7) ===${NC}"
create_repo "trip-planner-ai" "Generate complete travel itineraries"
create_repo "packing-list-generator" "Smart packing lists based on destination"
create_repo "flight-deal-finder" "Track and predict flight price drops"
create_repo "travel-expense-tracker" "Automatically categorize travel spending"
create_repo "local-experience-finder" "Discover authentic local activities"
create_repo "travel-document-organizer" "Manage passports, visas, and bookings"
create_repo "jet-lag-minimizer" "Personalized jet lag recovery plans"

# Entertainment (7)
echo -e "\n${GREEN}=== Entertainment (7) ===${NC}"
create_repo "movie-recommendation-ai" "Personalized film suggestions"
create_repo "playlist-mood-generator" "Create playlists based on mood and activity"
create_repo "book-discovery-engine" "Find books matching reading preferences"
create_repo "podcast-episode-finder" "Discover relevant podcast episodes"
create_repo "game-suggestion-engine" "Recommend games based on preferences"
create_repo "event-discovery-local" "Find local events matching interests"
create_repo "binge-watch-planner" "Optimize TV series watching schedule"

# Professional Development (7)
echo -e "\n${GREEN}=== Professional Development (7) ===${NC}"
create_repo "resume-optimizer-ai" "Improve resume for specific job postings"
create_repo "career-path-analyzer" "Analyze career progression opportunities"
create_repo "skill-gap-identifier" "Identify skills needed for career goals"
create_repo "networking-reminder" "Smart professional relationship maintenance"
create_repo "linkedin-post-optimizer" "Optimize posts for engagement"
create_repo "salary-negotiation-helper" "Data-driven salary negotiation insights"
create_repo "interview-prep-coach" "Personalized interview preparation"

# Content Creation (8)
echo -e "\n${GREEN}=== Content Creation (8) ===${NC}"
create_repo "blog-topic-generator" "Generate trending blog post ideas"
create_repo "content-calendar-ai" "Optimize content publishing schedule"
create_repo "headline-optimizer" "A/B test and optimize headlines"
create_repo "social-media-caption-writer" "Generate engaging social media captions"
create_repo "hashtag-recommender" "Suggest relevant hashtags for reach"
create_repo "video-script-outliner" "Create video content outlines"
create_repo "thumbnail-ab-tester" "Test and optimize video thumbnails"
create_repo "engagement-predictor" "Predict post engagement before publishing"

# Family & Relationships (6)
echo -e "\n${GREEN}=== Family & Relationships (6) ===${NC}"
create_repo "family-calendar-sync" "Coordinate family schedules intelligently"
create_repo "gift-reminder-ai" "Remember important dates and gift preferences"
create_repo "relationship-check-in" "Relationship health monitoring and tips"
create_repo "family-meal-planner" "Plan meals considering preferences and nutrition"
create_repo "kids-activity-suggester" "Age-appropriate activity recommendations"
create_repo "shared-expense-tracker" "Fair expense splitting for couples/families"

# Food & Nutrition (7)
echo -e "\n${GREEN}=== Food & Nutrition (7) ===${NC}"
create_repo "meal-prep-optimizer" "Efficient meal prep planning"
create_repo "nutrition-goal-tracker" "Track macros and nutritional goals"
create_repo "recipe-substitute-finder" "Find ingredient substitutions"
create_repo "leftover-recipe-generator" "Create recipes from leftover ingredients"
create_repo "restaurant-recommender-ai" "Personalized restaurant suggestions"
create_repo "food-waste-reducer" "Minimize food waste through smart planning"
create_repo "dietary-restriction-helper" "Meal planning for dietary restrictions"

# Transportation (6)
echo -e "\n${GREEN}=== Transportation (6) ===${NC}"
create_repo "commute-optimizer-ai" "Find fastest routes considering real-time traffic"
create_repo "parking-spot-predictor" "Predict parking availability"
create_repo "vehicle-maintenance-tracker" "Predictive car maintenance scheduling"
create_repo "carpooling-matcher" "Connect commuters with similar routes"
create_repo "fuel-efficiency-coach" "Improve driving for better fuel economy"
create_repo "public-transit-planner" "Optimize public transportation routes"

# Security & Privacy (7)
echo -e "\n${GREEN}=== Security & Privacy (7) ===${NC}"
create_repo "password-strength-analyzer" "Evaluate and improve password security"
create_repo "phishing-detector-ai" "Identify phishing attempts in emails"
create_repo "privacy-settings-optimizer" "Audit and optimize privacy settings"
create_repo "data-breach-monitor" "Monitor for personal data breaches"
create_repo "secure-file-organizer" "Organize and encrypt sensitive files"
create_repo "permission-audit-tool" "Review app permissions and privacy risks"
create_repo "identity-theft-preventer" "Monitor and prevent identity theft"

# Developer Tools (3)
echo -e "\n${GREEN}=== Developer Tools (3) ===${NC}"
create_repo "code-review-assistant" "AI-powered code review suggestions"
create_repo "bug-predictor" "Predict potential bugs before deployment"
create_repo "documentation-generator" "Auto-generate code documentation"

# Summary
echo -e "\n${GREEN}=== Summary ===${NC}"
echo "Total repositories processed: $CURRENT"
if [ "$DRY_RUN" = true ]; then
    echo -e "${YELLOW}DRY RUN completed - no repositories were actually created${NC}"
else
    SUCCEEDED=$((CURRENT - FAILED))
    echo -e "${GREEN}Successfully created: $SUCCEEDED${NC}"
    if [ $FAILED -gt 0 ]; then
        echo -e "${RED}Failed: $FAILED${NC}"
    fi
fi

echo -e "\n${GREEN}Done!${NC}"
