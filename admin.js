import { auth, db } from "./firebase-config.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    onSnapshot,
    query,
    orderBy,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const tbody = document.getElementById("ordersTableBody");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, user => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    loadOrders();
});

logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
});

function loadOrders() {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    onSnapshot(q, snapshot => {
        if (snapshot.empty) {
            tbody.innerHTML = `
        <tr>
          <td colspan="5" class="empty-state">No orders yet.</td>
        </tr>
      `;
            return;
        }

        tbody.innerHTML = snapshot.docs.map(docSnap => {
            const order = docSnap.data();
            const itemsText = order.items
                .map(item => `${item.name} x${item.quantity}`)
                .join(", ");

            return `
        <tr>
          <td>${itemsText}</td>
          <td><strong>${order.seatNumber}</strong></td>
          <td>${getStatusBadge(order.status)}</td>
          <td>₹${order.total}</td>
          <td>
            ${order.status !== "Delivered"
                    ? `<button class="action-btn" data-id="${docSnap.id}">Mark Delivered</button>`
                    : `<span>-</span>`
                }
          </td>
        </tr>
      `;
        }).join("");

        document.querySelectorAll(".action-btn").forEach(btn => {
            btn.addEventListener("click", async e => {
                const id = e.target.dataset.id;
                await updateDoc(doc(db, "orders", id), {
                    status: "Delivered"
                });
            });
        });
    });
}

function getStatusBadge(status) {
    if (status === "Pending") {
        return `<span class="status-badge status-pending">Pending</span>`;
    }
    if (status === "Preparing") {
        return `<span class="status-badge status-preparing">Preparing</span>`;
    }
    return `<span class="status-badge status-delivered">Delivered</span>`;
}