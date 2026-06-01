package com.dnd.tabletop.modules.events;

import java.time.LocalDateTime;

/**
 * Base class for all game events in the event bus
 */
public abstract class GameEvent {
    
    private final String eventId;
    private final LocalDateTime timestamp;
    private final String sessionId;

    protected GameEvent(String sessionId) {
        this.eventId = java.util.UUID.randomUUID().toString();
        this.timestamp = LocalDateTime.now();
        this.sessionId = sessionId;
    }

    public String getEventId() {
        return eventId;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public String getSessionId() {
        return sessionId;
    }

}
