// Set each trainer's destination to its new URL when it is ready to reopen.
export const trainers = Object.freeze({
  writing: { name: 'Writing Trainer', destination: null },
  conversation: { name: 'Conversation Trainer', destination: null }
});

export const trainerNotice = '<span class="pending trainer-status">Being updated</span>';
