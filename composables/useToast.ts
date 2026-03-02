interface Toast {
    id: string;
    title: string;
    description?: string;
    color: "green" | "red" | "amber" | "blue";
    timeout: number;
}

const toasts = ref<Toast[]>([]);

export const useToast = () => {
    function add(toast: Omit<Toast, "id">) {
        const id = crypto.randomUUID();
        const newToast: Toast = { ...toast, id };

        toasts.value.push(newToast);

        if (toast.timeout > 0) {
            setTimeout(() => {
                remove(id);
            }, toast.timeout);
        }
    }

    function remove(id: string) {
        const index = toasts.value.findIndex((t) => t.id === id);
        if (index > -1) {
            toasts.value.splice(index, 1);
        }
    }

    return {
        toasts: readonly(toasts),
        add,
        remove,
    };
};
