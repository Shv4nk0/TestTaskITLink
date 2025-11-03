import { RootState } from "@/store";
import { Contact } from "@/store/slices/contactSlice";
import { Geist, Geist_Mono } from "next/font/google";
import { useSelector } from "react-redux";
import { Button } from "react-bootstrap";
import { useState } from "react";
import ContactModal from "@/components/organisms/ContactModal";
import RedactModal from "@/components/organisms/RedactModal";
import ContactCard from "@/components/molecules/ContactCard";
import Filters from "@/components/molecules/Filters";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export default function Home() {
	const contactsList = useSelector((s: RootState) => s.contacts.contactList);

	const [showModal, setShowModal] = useState(true);
	const [redactedContact, setRedactedContact] = useState<Contact | null>(null);
	const [showUpdateModal, setShowUpdateModal] = useState(false);

	const [filterType, setFilterType] = useState<
		"all" | "phone" | "email" | "telegram" | "other"
	>("all");
	const [sortOrder, setSortOrder] = useState<"new" | "old">("new");

	const filteredContacts = contactsList
		.filter((contact) =>
			filterType === "all" ? true : contact.type === filterType
		)
		.sort((a, b) =>
			sortOrder === "new"
				? b.createdAt - a.createdAt
				: a.createdAt - b.createdAt
		);

	return (
		<>
			<div
				className={`${geistSans.className} ${geistMono.className} flex min-h-screen items-center justify-center  font-sans bg-[rgb(8,8,8)]`}
			>
				<ContactModal showModal={showModal} setShowModal={setShowModal} />

				<RedactModal
					showModal={showUpdateModal}
					setShowModal={setShowUpdateModal}
					redactedContact={redactedContact}
				/>

				<div className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-28 px-16 sm:items-start ">
					<div className="flex flex-col w-full h-full ">
						<Button
							className=" hover:opacity-50 transition-opacity bg-[rgb(18,18,18)] border py-4 rounded-lg"
							onClick={() => setShowModal(true)}
						>
							Добавить контакт
						</Button>
						<Filters
							filterType={filterType}
							setFilterType={setFilterType}
							sortOrder={sortOrder}
							setSortOrder={setSortOrder}
						/>
						{filteredContacts.map((contact) => (
							// На кейс больших данных можно подключить виртуализацию в список
							<ContactCard
								contact={contact}
								setShowModal={setShowUpdateModal}
								setContact={setRedactedContact}
							/>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
