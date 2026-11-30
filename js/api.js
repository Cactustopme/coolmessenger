import { CONFIG } from './config.js';
import { getSessionID } from './auth.js';

const API = CONFIG.API_BASE;

async function request(endpoint, options = {}) {
    const url = `${API}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    const requiresSession = ![
        '/auth/signup',
        '/auth/login',
        '/auth/session/refresh'
    ].includes(endpoint);
    const sessionID = requiresSession ? getSessionID() : null;
    if (sessionID) {
        headers['Authorization'] = sessionID;
    }

    const response = await fetch(url, { ...options, headers });
    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error('Неверный ответ от сервера');
    }

    if (data && typeof data === 'object' && 'result' in data && data.result && data.result !== 'SUCCESS') {
        throw new Error(data.result);
    }

    return data;
}

export async function signup(email, username, password, phone = '') {
    return await request('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ email, username, password, phone })
    });
}

export async function userLogin(username, password) {
    return await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
    });
}

export async function isSessionValid() {
    return await request('/auth/session/valid', { method: 'GET' });
}

export async function refreshSession(deviceID, refreshToken) {
    return await request('/auth/session/refresh', {
        method: 'POST',
        body: JSON.stringify({ deviceID, refreshToken })
    });
}

export async function newDirectChat(targetUUID) {
    return await request('/chat/new-direct', {
        method: 'POST',
        body: JSON.stringify({ targetUUID })
    });
}

export async function newGroupChat(name) {
    return await request('/chat/new-group', {
        method: 'POST',
        body: JSON.stringify({ name })
    });
}

export async function searchUser(username) {
    return await request(`/auth/users/find?username=${encodeURIComponent(username)}`, {
        method: 'GET'
    });
}

export async function getUserData(uuid) {
    return await request(`/auth/users/find?id=${encodeURIComponent(uuid)}`);
}

export async function getThisUserData() {
    return await request('/auth/users/me', { method: 'GET' });
}

export async function addChatMember(chatUUID, userUUID) {
    return await request('/chat/members/add', {
        method: 'POST',
        body: JSON.stringify({ chatUUID, userUUID })
    });
}

export async function editChat(chatUUID, newName, newDescription) {
    const body = { chatUUID };
    if (newName !== undefined) body.newName = newName;
    if (newDescription !== undefined) body.newDescription = newDescription;
    return await request('/chat/edit', {
        method: 'PATCH',
        body: JSON.stringify(body)
    });
}

export async function editChatMember(chatUUID, userUUID, fields = {}) {
    return await request('/chat/members/edit', {
        method: 'PATCH',
        body: JSON.stringify({ chatUUID, userUUID, ...fields })
    });
}

export async function removeChatMember(chatID, userID) {
    return await request('/chat/members/remove', {
        method: 'DELETE',
        body: JSON.stringify({ chatID, userID })
    });
}

export async function deleteChat(chatUUID) {
    return await request('/chat/delete', {
        method: 'DELETE',
        body: JSON.stringify({ chatUUID })
    });
}

export async function updateCurrentUser(fields) {
    return await request('/auth/users/me', {
        method: 'PATCH',
        body: JSON.stringify(fields)
    });
}

export async function addContact(userID, firstName = '', lastName = '') {
    return await request('/contacts/add', {
        method: 'POST',
        body: JSON.stringify({ userID, firstName, lastName })
    });
}

export async function removeContact(userID) {
    return await request('/contacts/remove', {
        method: 'DELETE',
        body: JSON.stringify({ userID })
    });
}

export async function editContact(userID, fields = {}) {
    return await request('/contacts/edit', {
        method: 'PUT',
        body: JSON.stringify({ userID, ...fields })
    });
}

export async function getContacts() {
    return await request('/contacts/all', { method: 'GET' });
}

export async function appLogout() {
    return await request('/app-logout', { method: 'POST' });
}

export async function userLogout() {
    return await request('/user-logout', { method: 'POST' });
}