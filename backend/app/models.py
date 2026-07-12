from sqlalchemy import Column, Integer, String
from app.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcpName = Column(String, default="")
    interactionType = Column(String, default="")
    date = Column(String, default="")
    time = Column(String, default="")
    attendees = Column(String, default="")
    topicsDiscussed = Column(String, default="")
    materialsShared = Column(String, default="")
    samplesDistributed = Column(String, default="")
    sentiment = Column(String, default="")
    outcomes = Column(String, default="")
    followUpAction = Column(String, default="")
    notes = Column(String, default="")