import * as api from '../services';

export async function getContactsController() {
  return api.getContacts();
}

export async function addContactsController(data) {
  return api.addContacts(data);
}

export async function deleteContactsController(data) {
  return api.deleteContacts(data);
}
export async function updateContactsController(userId, contactId, data) {
  return api.updateContact(userId, contactId, data);
}
