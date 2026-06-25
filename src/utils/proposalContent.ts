export const serializeTechnologies = (
  technologies: string[], //technologies là nguyên liệu đầu vào.
): string | null => {
  const uniqueTechnologies = technologies //map/filter là các bước lọc và làm sạch. //uniqueTechnologies là kết quả sau khi làm sạch.
    .map((technology) => technology.trim())
    .filter(Boolean)
    .filter(
      (technology, index, allTechnologies) => //(currentValue, index, array)
        allTechnologies.findIndex(
          (item) => item.toLowerCase() === technology.toLowerCase(),
        ) === index,
    );

  return uniqueTechnologies.length > 0 ? uniqueTechnologies.join(", ") : null; //khi join tự biến thành string trả về 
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
