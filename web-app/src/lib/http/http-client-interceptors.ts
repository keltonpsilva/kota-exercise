import {
    AxiosError,
    type AxiosInstance,
    type InternalAxiosRequestConfig,
} from "axios";
import isEmpty from "lodash/isEmpty";
import { toast } from "sonner";

declare module "axios" {
    export interface AxiosRequestConfig {
        skipErrorToast?: boolean;
    }
}

type ValidationErrors = Record<string, string[]>;

type ProblemDetails = {
    type?: string;
    title?: string;
    status?: number;
    detail?: string;
    errors?: ValidationErrors;
    traceId?: string;
};

function hasValidationErrors(errors?: ValidationErrors): boolean {
    if (!errors || isEmpty(errors)) return false;

    return Object.values(errors).some((messages) => !isEmpty(messages));
}

function showValidationErrors(errors: ValidationErrors): void {
    Object.values(errors).forEach((messages) => {
        if (!isEmpty(messages)) {
            toast.error(messages[0]);
        }
    });
}

function handleError(ex: ProblemDetails) {
    const API_DEFAULT_MESSAGE = "The request is invalid";

    if (hasValidationErrors(ex.errors)) {
        showValidationErrors(ex.errors!);
        return;
    }

    if (!isEmpty(ex.detail)) {
        toast.error(ex.detail!);
        return;
    }

    if (!isEmpty(ex.title)) {
        toast.error(ex.title!);
        return;
    }

    toast.error(API_DEFAULT_MESSAGE);
}

async function onRequest(config: InternalAxiosRequestConfig) {
    return config;
}

async function onResponseError(error: AxiosError): Promise<AxiosError<unknown, unknown> | null> {

    if (error.config?.skipErrorToast) {
        return Promise.reject(error);
    }

    const { response } = error;

    if (response) {
        switch (response.status) {
            case 500:
                toast.error("Server Error", {
                    description: "Something went wrong on our end",
                });
                break;
            default:
                handleError(error?.response?.data as ProblemDetails);
                break;
        }
    }

    return Promise.reject(error);
};

export default function setupInterceptorsTo(
    axiosInstance: AxiosInstance
): AxiosInstance {
    axiosInstance.interceptors.request.use(onRequest, undefined);
    axiosInstance.interceptors.response.use((response) => response, onResponseError);

    return axiosInstance;
}