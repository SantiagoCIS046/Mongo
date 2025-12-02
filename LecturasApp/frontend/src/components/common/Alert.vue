<template>
  <Transition name="alert">
    <div v-if="show" class="alert" :class="alertClass">
      <span class="alert-icon">{{ icon }}</span>
      <span class="alert-message">{{ message }}</span>
      <button v-if="closable" class="alert-close" @click="close">✕</button>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "info",
    validator: (value) =>
      ["success", "error", "warning", "info"].includes(value),
  },
  message: {
    type: String,
    required: true,
  },
  closable: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["close"]);

const alertClass = computed(() => `alert-${props.type}`);

const icon = computed(() => {
  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };
  return icons[props.type];
});

const close = () => {
  emit("close");
};
</script>

<style scoped>
.alert {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: 500;
}

.alert-icon {
  font-size: var(--text-lg);
  font-weight: 700;
}

.alert-message {
  flex: 1;
}

.alert-close {
  background: none;
  border: none;
  font-size: var(--text-lg);
  cursor: pointer;
  padding: var(--spacing-xs);
  line-height: 1;
  opacity: 0.7;
  transition: opacity var(--transition-base);
}

.alert-close:hover {
  opacity: 1;
}

.alert-success {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--secondary-dark);
  border: 1px solid var(--secondary-color);
}

.alert-error {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--danger-dark);
  border: 1px solid var(--danger-color);
}

.alert-warning {
  background-color: rgba(245, 158, 11, 0.1);
  color: var(--warning-dark);
  border: 1px solid var(--warning-color);
}

.alert-info {
  background-color: rgba(59, 130, 246, 0.1);
  color: var(--info-dark);
  border: 1px solid var(--info-color);
}

.alert-enter-active,
.alert-leave-active {
  transition: all var(--transition-base);
}

.alert-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.alert-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
