import { Contact, removeContact } from "@/store/slices/contactSlice";
import { useDispatch } from "react-redux";

type Props = {
	contact: Contact;
	setContact: React.Dispatch<React.SetStateAction<Contact | null>>;
	setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const ContactCard = ({ contact, setContact, setShowModal }: Props) => {
	const dispatch = useDispatch();
	return (
		<div
			key={contact.id}
			className="mt-4 p-4 border rounded-lg w-full bg-[rgb(18,18,18)] "
		>
			<p>
				<strong>Тип:</strong> {contact.type}
			</p>
			<p>
				<strong>Имя:</strong> {contact.name}
			</p>
			<p>
				<strong>Номер Телефона:</strong> {contact.value}
			</p>
			<p>
				<strong>Описание:</strong> {contact.description}
			</p>

			<div className="flex gap-4 ml-auto mt-2 w-max">
				<button
					onClick={() => {
						setContact(contact);
						setShowModal(true);
					}}
					className="hover:opacity-50 transition-opacity"
				>
					Редактировать
				</button>
				<button
					onClick={() => {
						dispatch(removeContact(contact));
					}}
					className="hover:opacity-50 transition-opacity text-red-400"
				>
					Удалить
				</button>
			</div>
		</div>
	);
};

export default ContactCard;
