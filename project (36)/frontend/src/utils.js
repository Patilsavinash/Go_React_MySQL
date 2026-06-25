export const generateBaseURL = () => {
	const currentHost = window?.location?.host;
	const currentProtocol = window?.location?.protocol || "http:";
	const baseURL = `${currentProtocol}//${currentHost.replace(
		"3000",
		"8080",
	)}`;
	return baseURL;
};
