/**
* A small Axios instance factory used in the application.
*
* Exports:
* - `createInstance` — creates a pre-configured Axios instance.
* - Type aliases for header/option typing.
 * 
 * ! to send request to backend
 */
import type {
	AxiosHeaders,
	CreateAxiosDefaults,
	HeadersDefaults,
	RawAxiosRequestHeaders,
} from "axios";
import axios from "axios";

/** The form of headers accepted by the helper (raw or typed). */
export type AxiosAliaceHeader = RawAxiosRequestHeaders | AxiosHeaders | Partial<HeadersDefaults>;

/**
 * Properties passed to axios.create. All fields are optional; by default, baseURL and timeout are set.
 * 
 */
export type CreateInstanceProps = Partial<CreateAxiosDefaults>;

/**
 * Create axios-instance, used in application.
 *
 * By default:
 * - baseURL: http://127.0.0.1:8000/
 * - timeout: 10000ms
 * - withCredentials: true
 *
 * @param props Partial options for axios.create, overriding default values
 * @returns The configured axios instance
 * 
 */
export const createInstance = ({
	baseURL = "http://127.0.0.1:8000/",
	timeout = 10000,
	...restProps
}: CreateInstanceProps) => {
	const axiosInstance = axios.create({
		...restProps,
		baseURL,
		timeout,
		withCredentials: true,
	});

	return axiosInstance;
};
