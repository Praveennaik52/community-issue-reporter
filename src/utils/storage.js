const KEY = "cpr_issues_v1";

export function loadIssues() {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error(e);
        return [];
    }
}

export function saveIssues(issues) {
    localStorage.setItem(KEY, JSON.stringify(issues));
}

export function addIssue(issue) {
    const issues = loadIssues();
    issues.unshift(issue);
    saveIssues(issues);
}

export function updateIssueStatus(id, status) {
    const issues = loadIssues().map(i => i.id === id ? { ...i, status } : i);
    saveIssues(issues);
}

export function deleteIssue(id) {
    const issues = loadIssues().filter(i => i.id !== id);
    saveIssues(issues);
}
