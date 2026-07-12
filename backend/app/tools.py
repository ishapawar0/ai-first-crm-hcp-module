from langchain_core.tools import tool


@tool
def log_interaction(interaction_text: str):
    """
    Logs a new HCP interaction.
    """
    return {
        "status": "success",
        "tool": "log_interaction",
        "message": interaction_text
    }
@tool
def edit_interaction(updated_text:str):
    """
    Updates an existing HCP interaction.
    """
    return {
        "status": "success",
        "tool": "edit_interaction",
        "message": updated_text
    }
@tool
def schedule_followup(followup_details: str):
    """
    Schedules a follow-up action for the HCP.
    """
    return {
        "status": "success",
        "tool": "schedule_followup",
        "message": followup_details
    }
@tool
def recommend_next_action(interaction_summary: str):
    """
    Recommends the next best action based on the interaction.
    """
    return {
        "status": "success",
        "tool": "recommend_next_action",
        "message": interaction_summary
    }
@tool
def generate_summary(interaction_details: str):
    """
    Generates a concise CRM summary of the interaction.
    """
    return {
        "status": "success",
        "tool": "generate_summary",
        "message": interaction_details
    }
