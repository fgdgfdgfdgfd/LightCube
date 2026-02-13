function getMGPlus() {	
	if ("%player_has_permission_rankup1%" === "yes") {
		return "§7[Рядовой]";
	}
	if ("%player_has_permission_rankup2%" === "yes") {
	    return "§8[Ефрейтор]";
	}
	if ("%player_has_permission_rankup3%" === "yes") {
		return "§3[Мл.Сержант]";
	}
	if ("%player_has_permission_rankup4%" === "yes") {
		return "§e[Сержант]";
	}
	if ("%player_has_permission_rankup5%" === "yes") {
		return "§6[Ст.Сержант]";
	}
	if ("%player_has_permission_rankup6%" === "yes") {
		return "§5[Старшина]";
	}
	if ("%player_has_permission_rankup7%" === "yes") {
		return "§b[Прапорщик]";
	}
	if ("%player_has_permission_rankup8%" === "yes") {
		return "§a[Ст.Прапорщик]";
	}
	if ("%player_has_permission_rankup9%" === "yes") {
		return "§1[Мл.Лейтенант]";
	}
	if ("%player_has_permission_rankup10%" === "yes") {
		return "§4[Лейтенант]";
	}
	return "";
}
getMGPlus();