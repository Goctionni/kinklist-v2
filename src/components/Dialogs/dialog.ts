import { createApp } from "vue";
import type { Component } from "vue";

export const showDialog = async <T = unknown>(component: Component, props: Record<string, unknown>): Promise<T> => {
  return new Promise((resolve) => {
    const mountEl = document.createElement('div');
    document.body.appendChild(mountEl);
    const app = createApp(component, {
      ...props,
      onClose: ($event: T) => {
        app.unmount();
        mountEl.parentElement?.removeChild(mountEl);
        resolve($event);
      },
    });
    app.mount(mountEl);
  });
}