export const serializeTechnologies = (
  technologies: string[], // Danh sách technologies là nguyên liệu đầu vào.
): string | null => {
  const uniqueTechnologies = technologies // map/filter là các bước lọc và làm sạch.
    .map((technology) => technology.trim())
    .filter(Boolean)
    .filter(
      (technology, index, allTechnologies) => // Các tham số lần lượt là giá trị hiện tại, index và mảng gốc.
        allTechnologies.findIndex(
          (item) => item.toLowerCase() === technology.toLowerCase(),
        ) === index,
    );

  return uniqueTechnologies.length > 0 ? uniqueTechnologies.join(", ") : null; // join sẽ trả về chuỗi.
};

export const parseTechnologies = (technologies?: string | null): string[] => {
  if (!technologies?.trim()) {
    return [];
  }

  return technologies
    .split(",")
    .map((technology) => technology.trim())
    .filter(Boolean);
};
