//biến ký tự HTML nguy hiểm thành dạng text an toàn.
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const unorderedListRegex = /^[-*+]\s+/; // xử lý danh sách kh thứ tự => regex
const orderedListRegex = /^\d+[.)]\s+/;

export const plainTextToHtml = (input: string) => {
  const lines = input
    //mỗi hệ điều hành có kiểu xuống dòng khác nhau
    //chuẩn hóa kiểu xuống dòng
    //lines : là một mảng chứa từng dòng được tách ra từ input.
    .replaceAll("\r\n", "\n") //(kiểu ban dầu, kiểu chuẩn hóa)
    .replaceAll("\r", "\n")
    .split("\n"); //cắt chuỗi thành từng dòng, biến thành array.

  const htmlParts: string[] = []; // nơi chứa từng đoạn html sau khi convert
  let index = 0;

  while (index < lines.length) {
    const currentLine = lines[index].trim();

    if (!currentLine) {
      index += 1;
      continue;
    }

    if (unorderedListRegex.test(currentLine)) {
      const listItems: string[] = [];

      while (
        index < lines.length &&
        unorderedListRegex.test(lines[index].trim())
      ) {
        const itemText = lines[index].trim().replace(unorderedListRegex, "");
        listItems.push(`<li>${escapeHtml(itemText)}</li>`);
        index += 1;
      }

      htmlParts.push(`<ul>${listItems.join("")}</ul>`);
      continue;
    }

    //xử lý có thứ tự
    if (orderedListRegex.test(currentLine)) {
      const listItems: string[] = [];

      while (
        index < lines.length &&
        orderedListRegex.test(lines[index].trim())
      ) {
        const itemText = lines[index].trim().replace(orderedListRegex, ""); //string.replace(cái_muốn_thay, thay_bằng_cái_gì)
        listItems.push(`<li>${escapeHtml(itemText)}</li>`);
        index += 1;
      }

      //Lấy tất cả chuỗi <li>...</li> trong mảng listItems, nối lại thành một chuỗi HTML, bọc bên ngoài bằng thẻ <ol>...</ol>, rồi push chuỗi đó vào mảng htmlParts.
      htmlParts.push(`<ol>${listItems.join("")}</ol>`);
      continue;
    }

    //xử lý dòng => paragraph
    const paragraphLines: string[] = [];

    while (index < lines.length) {
      const line = lines[index].trim();

      if (
        !line ||
        unorderedListRegex.test(line) ||
        orderedListRegex.test(line)
      ) {
        break;
      }

      paragraphLines.push(escapeHtml(line));
      index += 1;
    }

    htmlParts.push(`<p>${paragraphLines.join("<br />")}</p>`);
  }

  return htmlParts.join(""); //.join("") sẽ nối các phần tử lại thành một chuỗi.
};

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
