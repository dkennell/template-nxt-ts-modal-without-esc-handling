'use client'

import { useState } from "react";
import Modal from "./components/Modal";

export default function Home() {
	const [modalOpen, setModalOpen] = useState(false)
  return (
    <>
			<button onClick={() => {setModalOpen(true)}}>Open Modal</button>
			<Modal open={modalOpen} onClose={() => {setModalOpen(false)}}>
				<p>Text from modal children</p>
				<button onClick={() => {setModalOpen(false)}}>Close Modal</button>
			</Modal>
    </>
  );
}
