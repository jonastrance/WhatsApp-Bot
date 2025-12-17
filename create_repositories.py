#!/usr/bin/env python3
"""
Script to create 121 AI-powered application repositories using GitHub API
Prerequisites:
  - Python 3.7+
  - PyGithub library (pip install PyGithub)
  - GitHub Personal Access Token

Usage:
  export GITHUB_TOKEN="your_token_here"
  python create_repositories.py [--dry-run] [--private]
"""

import os
import sys
import argparse
import time
from typing import List, Tuple

try:
    from github import Github, GithubException
except ImportError:
    print("Error: PyGithub library is not installed.")
    print("Install it with: pip install PyGithub")
    sys.exit(1)


# Repository definitions: (name, description)
REPOSITORIES: List[Tuple[str, str]] = [
    # Personal Productivity (20)
    ("ai-task-prioritizer", "Smart task ranking based on urgency and importance"),
    ("smart-calendar-assistant", "AI calendar optimization and scheduling"),
    ("focus-time-optimizer", "Distraction-free work session manager"),
    ("meeting-notes-summarizer", "Auto-generate meeting summaries"),
    ("email-smart-filter", "Intelligent email categorization"),
    ("daily-routine-planner", "Personalized routine suggestions"),
    ("habit-tracker-ai", "Smart habit formation coaching"),
    ("goal-progress-analyzer", "Track and predict goal completion"),
    ("time-block-suggester", "Optimal time blocking recommendations"),
    ("energy-level-tracker", "Monitor and optimize daily energy"),
    ("decision-helper-ai", "Multi-criteria decision making tool"),
    ("procrastination-buster", "Identify and overcome delays"),
    ("work-life-balance-coach", "Balance monitoring and tips"),
    ("context-switching-minimizer", "Reduce productivity loss"),
    ("smart-reminder-system", "Context-aware reminders"),
    ("personal-wiki-organizer", "Auto-organize knowledge base"),
    ("reading-list-curator", "Smart article recommendations"),
    ("note-connection-finder", "Link related notes automatically"),
    ("thought-to-task-converter", "Voice thoughts to actionable tasks"),
    ("morning-briefing-generator", "Personalized daily briefing"),

    # Financial Management (7)
    ("budget-optimizer-ai", "Intelligent budget allocation and optimization"),
    ("expense-categorizer", "Automatic expense classification and insights"),
    ("investment-portfolio-analyzer", "AI-driven portfolio recommendations"),
    ("bill-payment-predictor", "Predict and schedule upcoming bills"),
    ("savings-goal-helper", "Personalized savings strategies"),
    ("financial-health-scorer", "Comprehensive financial wellness assessment"),
    ("subscription-manager-ai", "Track and optimize recurring subscriptions"),

    # Health & Wellness (8)
    ("symptom-tracker-ai", "Track symptoms and identify patterns"),
    ("medication-reminder-smart", "Intelligent medication scheduling"),
    ("workout-plan-generator", "Personalized fitness routines"),
    ("sleep-quality-analyzer", "Sleep pattern analysis and improvement tips"),
    ("stress-level-monitor", "Real-time stress detection and management"),
    ("hydration-reminder-ai", "Smart water intake tracking"),
    ("mental-health-journal", "AI-powered mood tracking and insights"),
    ("posture-correction-coach", "Computer vision posture monitoring"),

    # Home & Lifestyle (7)
    ("smart-home-optimizer", "Optimize smart home device automation"),
    ("maintenance-schedule-ai", "Predictive home maintenance reminders"),
    ("grocery-list-generator", "AI-powered shopping list creation"),
    ("declutter-assistant", "Guided minimalism and organization"),
    ("plant-care-reminder", "Personalized plant watering schedules"),
    ("energy-usage-optimizer", "Reduce home energy consumption"),
    ("chore-rotation-scheduler", "Fair household task distribution"),

    # Communication (7)
    ("message-tone-analyzer", "Analyze and improve message sentiment"),
    ("conversation-summarizer", "Summarize long chat threads"),
    ("meeting-scheduler-ai", "Find optimal meeting times across time zones"),
    ("email-response-generator", "Smart email reply suggestions"),
    ("language-simplifier", "Convert complex text to simple language"),
    ("sentiment-checker", "Check emotional tone before sending"),
    ("translation-context-keeper", "Context-aware multilingual translation"),

    # Learning & Development (8)
    ("learning-path-creator", "Personalized skill development roadmaps"),
    ("flashcard-generator-ai", "Auto-generate study flashcards from content"),
    ("study-schedule-optimizer", "Optimize study sessions using spaced repetition"),
    ("concept-explainer", "Simplify complex topics with examples"),
    ("quiz-generator-smart", "Generate practice quizzes from materials"),
    ("progress-tracker-learning", "Track and visualize learning progress"),
    ("resource-recommender-edu", "Curate learning resources based on goals"),
    ("peer-study-matcher", "Connect learners with similar goals"),

    # Shopping & Commerce (6)
    ("price-tracker-ai", "Track prices and predict best time to buy"),
    ("product-comparison-engine", "Compare products across multiple factors"),
    ("review-analyzer", "Summarize product reviews with sentiment analysis"),
    ("wardrobe-manager-ai", "Track clothing and suggest outfit combinations"),
    ("deal-finder-smart", "Find best deals based on purchase history"),
    ("gift-recommendation-engine", "Personalized gift suggestions"),

    # Travel (7)
    ("trip-planner-ai", "Generate complete travel itineraries"),
    ("packing-list-generator", "Smart packing lists based on destination"),
    ("flight-deal-finder", "Track and predict flight price drops"),
    ("travel-expense-tracker", "Automatically categorize travel spending"),
    ("local-experience-finder", "Discover authentic local activities"),
    ("travel-document-organizer", "Manage passports, visas, and bookings"),
    ("jet-lag-minimizer", "Personalized jet lag recovery plans"),

    # Entertainment (7)
    ("movie-recommendation-ai", "Personalized film suggestions"),
    ("playlist-mood-generator", "Create playlists based on mood and activity"),
    ("book-discovery-engine", "Find books matching reading preferences"),
    ("podcast-episode-finder", "Discover relevant podcast episodes"),
    ("game-suggestion-engine", "Recommend games based on preferences"),
    ("event-discovery-local", "Find local events matching interests"),
    ("binge-watch-planner", "Optimize TV series watching schedule"),

    # Professional Development (7)
    ("resume-optimizer-ai", "Improve resume for specific job postings"),
    ("career-path-analyzer", "Analyze career progression opportunities"),
    ("skill-gap-identifier", "Identify skills needed for career goals"),
    ("networking-reminder", "Smart professional relationship maintenance"),
    ("linkedin-post-optimizer", "Optimize posts for engagement"),
    ("salary-negotiation-helper", "Data-driven salary negotiation insights"),
    ("interview-prep-coach", "Personalized interview preparation"),

    # Content Creation (8)
    ("blog-topic-generator", "Generate trending blog post ideas"),
    ("content-calendar-ai", "Optimize content publishing schedule"),
    ("headline-optimizer", "A/B test and optimize headlines"),
    ("social-media-caption-writer", "Generate engaging social media captions"),
    ("hashtag-recommender", "Suggest relevant hashtags for reach"),
    ("video-script-outliner", "Create video content outlines"),
    ("thumbnail-ab-tester", "Test and optimize video thumbnails"),
    ("engagement-predictor", "Predict post engagement before publishing"),

    # Family & Relationships (6)
    ("family-calendar-sync", "Coordinate family schedules intelligently"),
    ("gift-reminder-ai", "Remember important dates and gift preferences"),
    ("relationship-check-in", "Relationship health monitoring and tips"),
    ("family-meal-planner", "Plan meals considering preferences and nutrition"),
    ("kids-activity-suggester", "Age-appropriate activity recommendations"),
    ("shared-expense-tracker", "Fair expense splitting for couples/families"),

    # Food & Nutrition (7)
    ("meal-prep-optimizer", "Efficient meal prep planning"),
    ("nutrition-goal-tracker", "Track macros and nutritional goals"),
    ("recipe-substitute-finder", "Find ingredient substitutions"),
    ("leftover-recipe-generator", "Create recipes from leftover ingredients"),
    ("restaurant-recommender-ai", "Personalized restaurant suggestions"),
    ("food-waste-reducer", "Minimize food waste through smart planning"),
    ("dietary-restriction-helper", "Meal planning for dietary restrictions"),

    # Transportation (6)
    ("commute-optimizer-ai", "Find fastest routes considering real-time traffic"),
    ("parking-spot-predictor", "Predict parking availability"),
    ("vehicle-maintenance-tracker", "Predictive car maintenance scheduling"),
    ("carpooling-matcher", "Connect commuters with similar routes"),
    ("fuel-efficiency-coach", "Improve driving for better fuel economy"),
    ("public-transit-planner", "Optimize public transportation routes"),

    # Security & Privacy (7)
    ("password-strength-analyzer", "Evaluate and improve password security"),
    ("phishing-detector-ai", "Identify phishing attempts in emails"),
    ("privacy-settings-optimizer", "Audit and optimize privacy settings"),
    ("data-breach-monitor", "Monitor for personal data breaches"),
    ("secure-file-organizer", "Organize and encrypt sensitive files"),
    ("permission-audit-tool", "Review app permissions and privacy risks"),
    ("identity-theft-preventer", "Monitor and prevent identity theft"),

    # Developer Tools (3)
    ("code-review-assistant", "AI-powered code review suggestions"),
    ("bug-predictor", "Predict potential bugs before deployment"),
    ("documentation-generator", "Auto-generate code documentation"),
]


class RepositoryCreator:
    """Handles creation of GitHub repositories."""

    def __init__(self, token: str, dry_run: bool = False, private: bool = False):
        """Initialize the repository creator.

        Args:
            token: GitHub personal access token
            dry_run: If True, only simulate creation
            private: If True, create private repositories
        """
        self.github = Github(token)
        self.user = self.github.get_user()
        self.dry_run = dry_run
        self.private = private
        self.created = 0
        self.failed = 0
        self.skipped = 0

    def create_repository(self, name: str, description: str, index: int, total: int) -> bool:
        """Create a single repository.

        Args:
            name: Repository name
            description: Repository description
            index: Current repository index
            total: Total number of repositories

        Returns:
            True if successful, False otherwise
        """
        print(f"[{index}/{total}] Creating: {name}")

        if self.dry_run:
            print(f"  [DRY RUN] Would create: {name}")
            print(f"  Description: {description}")
            print(f"  Private: {self.private}")
            return True

        try:
            repo = self.user.create_repo(
                name=name,
                description=description,
                private=self.private,
                auto_init=True,  # Create with README
                has_issues=True,
                has_wiki=False,
                has_downloads=True
            )
            print(f"  ✓ Created: {repo.html_url}")
            time.sleep(1)  # Rate limiting protection
            return True

        except GithubException as e:
            if e.status == 422 and "name already exists" in str(e):
                print(f"  ⊘ Skipped: Repository already exists")
                self.skipped += 1
                return False
            else:
                print(f"  ✗ Failed: {e.data.get('message', str(e))}")
                self.failed += 1
                return False
        except Exception as e:
            print(f"  ✗ Error: {str(e)}")
            self.failed += 1
            return False

    def create_all_repositories(self) -> None:
        """Create all 121 repositories."""
        total = len(REPOSITORIES)

        print(f"\n{'='*60}")
        print(f"Creating {total} AI-Powered Application Repositories")
        print(f"User: {self.user.login}")
        print(f"Visibility: {'Private' if self.private else 'Public'}")
        if self.dry_run:
            print("Mode: DRY RUN (no repositories will be created)")
        print(f"{'='*60}\n")

        for index, (name, description) in enumerate(REPOSITORIES, 1):
            if self.create_repository(name, description, index, total):
                self.created += 1

        # Print summary
        print(f"\n{'='*60}")
        print("Summary")
        print(f"{'='*60}")
        print(f"Total processed: {total}")

        if self.dry_run:
            print("DRY RUN completed - no repositories were actually created")
        else:
            print(f"Successfully created: {self.created}")
            if self.skipped > 0:
                print(f"Skipped (already exist): {self.skipped}")
            if self.failed > 0:
                print(f"Failed: {self.failed}")

        print(f"{'='*60}\n")


def main():
    """Main entry point."""
    parser = argparse.ArgumentParser(
        description="Create 121 AI-powered application repositories on GitHub"
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Simulate repository creation without actually creating them"
    )
    parser.add_argument(
        "--private",
        action="store_true",
        help="Create private repositories instead of public"
    )
    parser.add_argument(
        "--token",
        help="GitHub personal access token (or set GITHUB_TOKEN env var)"
    )

    args = parser.parse_args()

    # Get GitHub token
    token = args.token or os.getenv("GITHUB_TOKEN")
    if not token:
        print("Error: GitHub token is required.")
        print("Either set GITHUB_TOKEN environment variable or use --token flag")
        print("\nTo create a token:")
        print("1. Go to https://github.com/settings/tokens")
        print("2. Generate a new token with 'repo' scope")
        print("3. Set it as: export GITHUB_TOKEN='your_token_here'")
        sys.exit(1)

    # Validate token
    try:
        creator = RepositoryCreator(token, args.dry_run, args.private)
        creator.create_all_repositories()
    except Exception as e:
        print(f"Error: {str(e)}")
        sys.exit(1)


if __name__ == "__main__":
    main()
