/**
* A robust helper for dynamic imports.
*
* Wraps a dynamic import and, if it fails, retries it
* a specified number of times before finally giving up. Useful for
* lazy loading pages/components in environments where imports may
* temporarily fail due to network or bundler issues.
*
* @param asyncImport A function returning a dynamic import promise
* @param attempts The number of attempts (default 10)
* @returns A promise resolving to the loaded module/value
 * 
 */
export const asyncImportLoader = <T>(asyncImport: () => Promise<T>, attempts = 10): Promise<T> => {
	return new Promise((resolve, reject) => {
		asyncImport()
			.then(resolve)
			.catch((error) => {
				setTimeout(() => {
					if (attempts === 0) {
						reject(error);
						return;
					}
					asyncImportLoader(asyncImport, attempts - 1).then(resolve, reject);
				}, 1000);
			});
	});
};
