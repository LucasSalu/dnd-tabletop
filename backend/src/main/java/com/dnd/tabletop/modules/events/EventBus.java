package com.dnd.tabletop.modules.events;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Consumer;

/**
 * Central event bus for decoupled module communication
 */
@Service
public class EventBus {

    private final ApplicationEventPublisher eventPublisher;
    private final Map<Class<?>, List<Consumer<? extends GameEvent>>> listeners = new ConcurrentHashMap<>();

    public EventBus(ApplicationEventPublisher eventPublisher) {
        this.eventPublisher = eventPublisher;
    }

    /**
     * Publish an event to all listeners
     */
    public void publish(GameEvent event) {
        eventPublisher.publishEvent(event);
        notifyListeners(event);
    }

    /**
     * Subscribe to events of a specific type
     */
    @SuppressWarnings("unchecked")
    public <T extends GameEvent> void subscribe(Class<T> eventType, Consumer<T> listener) {
        listeners.computeIfAbsent(eventType, k -> new ArrayList<>())
                .add((Consumer<? extends GameEvent>) listener);
    }

    @SuppressWarnings("unchecked")
    private void notifyListeners(GameEvent event) {
        List<Consumer<? extends GameEvent>> eventListeners = listeners.get(event.getClass());
        if (eventListeners != null) {
            eventListeners.forEach(listener -> {
                try {
                    ((Consumer<GameEvent>) listener).accept(event);
                } catch (Exception e) {
                    // Log error but don't crash
                }
            });
        }
    }

}
