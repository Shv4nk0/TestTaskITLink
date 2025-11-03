type Props = {
	filterType: "all" | "phone" | "email" | "telegram" | "other";
	setFilterType: React.Dispatch<
		React.SetStateAction<"all" | "phone" | "email" | "telegram" | "other">
	>;
	sortOrder: "new" | "old";
	setSortOrder: React.Dispatch<React.SetStateAction<"new" | "old">>;
};

const Filters = ({
	filterType,
	setFilterType,
	sortOrder,
	setSortOrder,
}: Props) => {
	return (
		<div className="flex gap-4 mb-4 mt-4">
			<select
				className="border rounded-lg bg-[rgb(18,18,18)] px-2 py-1 hover:opacity-50 transition-opacity"
				value={filterType}
				onChange={(e) => setFilterType(e.target.value as any)}
			>
				<option value="all">Все типы</option>
				<option value="phone">Телефоны</option>
				<option value="email">Email</option>
				<option value="telegram">Telegram</option>
				<option value="other">Другое</option>
			</select>

			<select
				className="border rounded-lg bg-[rgb(18,18,18)] px-2 py-1 hover:opacity-50 transition-opacity"
				value={sortOrder}
				onChange={(e) => setSortOrder(e.target.value as any)}
			>
				<option value="new">Новые сначала</option>
				<option value="old">Старые сначала</option>
			</select>
		</div>
	);
};

export default Filters;
