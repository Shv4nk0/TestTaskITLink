import {
	addNewContact,
	Contact,
	ContactType,
	redactContact,
} from "@/store/slices/contactSlice";
import { ContactForm, contactSchema } from "@/validation/contactSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

type Props = {
	showModal: boolean;
	setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
	redactedContact: Contact | null;
};

const RedactModal = ({ showModal, setShowModal, redactedContact }: Props) => {
	const dispatch = useDispatch();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ContactForm>({
		resolver: zodResolver(contactSchema),
	});

	return (
		<>
			{showModal && (
				<div
					onClick={() => {
						setShowModal(false);
					}}
					className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
				>
					<div
						onClick={(e) => e.stopPropagation()}
						className="bg-[rgb(18,18,18)] p-6 rounded-xl border w-full max-w-md"
					>
						<form
							onSubmit={handleSubmit((data) => {
								dispatch(
									redactContact({
										...(redactedContact as Contact),
										name: data.name,
										type: data.type as ContactType,
										value: data.phoneNumber,
										description: data.description,
									})
								);
								setShowModal(false);
								alert("Контакт успешно отредактирован");
							})}
							className="flex flex-col gap-4 w-full  rounded-lg p-8 mb-4 bg-[rgb(18,18,18)]"
						>
							<label className="w-full flex">
								<p className="whitespace-nowrap mr-1">Тип:</p>
								<select
									className="border w-full rounded-lg bg-[rgb(18,18,18)]"
									{...register("type")}
									defaultValue="phone"
								>
									<option value="phone">Телефон</option>
									<option value="email">Email</option>
									<option value="telegram">Telegram</option>
									<option value="other">Другое</option>
								</select>
							</label>
							{errors.type && (
								<p className="text-red-500">{errors.type.message}</p>
							)}
							<label className="w-full flex">
								<p className="whitespace-nowrap mr-1">Имя:</p>
								<input
									type="text"
									className="border w-full rounded-lg"
									{...register("name")}
								/>
							</label>
							{errors.name && (
								<p className="text-red-500">{errors.name.message}</p>
							)}
							<label className="w-full flex">
								<p className="whitespace-nowrap mr-1">Номер телефона:</p>
								<input
									type="text"
									className="border rounded-lg whitespace-nowrap w-full"
									{...register("phoneNumber")}
								/>
							</label>
							{errors.phoneNumber && (
								<p className="text-red-500">{errors.phoneNumber.message}</p>
							)}

							<label className="flex">
								<p className="whitespace-nowrap mr-1">Описание:</p>
								<input
									type="text"
									className="border w-full rounded-lg"
									{...register("description")}
								/>
							</label>

							<input
								type="submit"
								className=" hover:opacity-50 transition-opacity"
								value="Редактировать контакт"
							/>
						</form>
					</div>
				</div>
			)}
		</>
	);
};

export default RedactModal;
