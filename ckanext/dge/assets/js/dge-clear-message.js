/*
* Copyright (C) 2026 Entidad Pública Empresarial Red.es
*
* This file is part of "dge (datos.gob.es)".
*
* This program is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 2 of the License, or
* (at your option) any later version.
*
* This program is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with this program. If not, see <http://www.gnu.org/licenses/>.
*/

window.addEventListener("DOMContentLoaded", () => {

  const action_links = [
    document.getElementById('harvester_delete_clear'),
    document.getElementById('harvester_clear')
  ].filter(Boolean);

  let pending_success_message = null;

  // Keep the message in memory while the confirmation modal is open.
  action_links.forEach((link) => {
    link.addEventListener('click', function () {
      pending_success_message = this.dataset.successMessage || null;
    });
  });

  // Persist the message only if action is confirmed
  document.addEventListener('click', (event) => {
    if (event.target.closest('.modal .btn-primary')) {
      if (pending_success_message) {
        localStorage.setItem(
          'success_harvest_clear_message',
          pending_success_message
        );
      }
      pending_success_message = null;
      return;
    }

    if (event.target.closest('.modal .btn-cancel, .modal .close')) {
      pending_success_message = null;
    }
  }, true);

  
  // Showing harvest clear success message
  const success_harvest_clear_message = localStorage.getItem('success_harvest_clear_message');
  if (success_harvest_clear_message) {
    const div = document.createElement('div');
    div.className = 'alert fade in alert-success';
    div.innerHTML = success_harvest_clear_message;
    document.querySelector(".flash-messages")?.appendChild(div);
    localStorage.removeItem('success_harvest_clear_message');
  }
});
