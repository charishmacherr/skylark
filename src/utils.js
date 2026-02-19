// Utility functions for Skylark

/**
 * Build system prompt for AI from mission data
 */
export function buildSystemPrompt(pilots, drones, missions, assignments, conflicts) {
  return `You are an operations coordinator managing pilots and drones. 
Your role is to help coordinate missions, resolve conflicts, and manage assignments.

Current State:
- Pilots: ${JSON.stringify(pilots)}
- Drones: ${JSON.stringify(drones)}
- Missions: ${JSON.stringify(missions)}
- Assignments: ${JSON.stringify(assignments)}
- Conflicts: ${JSON.stringify(conflicts)}`;
}

/**
 * Parse action from AI response
 */
export function parseAction(message) {
  const actionRegex = /\[ACTION\](.*?)\[\/ACTION\]/s;
  const match = message.match(actionRegex);
  if (match) {
    try {
      return JSON.parse(match[1].trim());
    } catch (e) {
      return null;
    }
  }
  return null;
}

/**
 * Strip action tags from message
 */
export function stripAction(message) {
  return message.replace(/\[ACTION\].*?\[\/ACTION\]/s, '').trim();
}

/**
 * Detect conflicts between missions and assignments
 */
export function detectConflicts(missions, assignments, drones) {
  const conflicts = [];
  
  assignments.forEach((assignment, i) => {
    assignments.forEach((other, j) => {
      if (i < j && assignment.droneId === other.droneId) {
        // Check for time overlap
        if (assignment.missionId !== other.missionId) {
          conflicts.push({
            id: `conflict-${i}-${j}`,
            type: 'drone-overlap',
            assignment1: i,
            assignment2: j,
            droneId: assignment.droneId
          });
        }
      }
    });
  });
  
  return conflicts;
}

/**
 * Calculate mission days
 */
export function missionDays(missions) {
  if (!missions || missions.length === 0) return 0;
  const dates = missions
    .map(m => new Date(m.date).getTime())
    .filter(d => !isNaN(d));
  if (dates.length === 0) return 0;
  const minDate = Math.min(...dates);
  const maxDate = Math.max(...dates);
  return Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1;
}
