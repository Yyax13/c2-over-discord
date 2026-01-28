function trimSuffix(str: string, suffix: string): string {
    return str.endsWith(suffix)
        ? str.slice(0, -suffix.length)
        : str;

}

function trimPrefix(str: string, prefix: string): string {
    if (str.startsWith(prefix)) {
        return str.slice(prefix.length);
    
    }
    
    return str;

}


export { trimSuffix, trimPrefix }