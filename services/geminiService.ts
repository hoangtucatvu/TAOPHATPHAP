import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getWordCount = (duration: number): number => {
    // User requested a much longer script, targeting over 50,000 words for 1 hour.
    // While a meditative pace is slow (100-130 wpm), the user's goal is a very large
    // block of text. We will use a much larger multiplier to instruct the model
    // to generate a significantly more substantial and detailed script.
    // This multiplier aims to satisfy the user's need for more content volume.
    return duration * 800; // Adjusted to generate a very large word count, closer to the user's request.
};

const getStyleDescription = (style: string): string => {
    switch (style) {
        case 'phap-thoai':
            return "Giống như lời giảng của một thiền sư hoặc trụ trì trong một buổi pháp thoại. Giọng điệu cần uy nghi, từ tốn, có dẫn kinh Phật, giải thích giáo lý một cách sâu sắc và lồng ghép các câu chuyện đời thực để minh họa.";
        case 'thien-van':
            return "Đây là một bài thiền văn, giàu hình ảnh, nhiều khoảng lặng và ẩn dụ. Giọng văn nên trầm, nhẹ nhàng, sử dụng nhiều hình ảnh từ thiên nhiên (như gió, mưa, trăng, lá...). Nội dung không đi sâu vào lý luận giáo điều mà tập trung vào việc khơi gợi cảm xúc và sự tĩnh tại trong tâm hồn.";
        case 'tan-van':
            return "Viết theo phong cách tản văn Phật pháp. Giọng kể cần nhẹ nhàng, gần gũi và giàu cảm xúc. Bắt đầu bằng những trải nghiệm, câu chuyện từ đời sống thường ngày, sau đó nhẹ nhàng dẫn dắt và kết lại bằng một triết lý Phật pháp sâu sắc.";
        case 'truyen-ngan':
            return "Kể một câu chuyện Phật giáo ngắn gọn, súc tích để minh họa cho một giáo lý cụ thể (như nhân quả, lòng biết ơn, sự buông bỏ...). Câu chuyện cần dễ hiểu, cảm động, có thể có một kết thúc mở để gợi lại suy ngẫm cho người nghe.";
        case 'phap-thoai-hien-dai':
            return "Giảng giải Phật pháp theo ngôn ngữ hiện đại, trẻ trung và dễ hiểu. Phong cách này hướng đến giới trẻ hoặc những người bận rộn, sử dụng các ví dụ và ngôn ngữ gần gũi với cuộc sống ngày nay để thông điệp Phật pháp trở nên thiết thực hơn.";
        default:
            return "Giọng văn ấm áp, hiền hậu, sâu lắng và tĩnh tại. Xây dựng nội dung theo lối kể chuyện, dẫn dắt nhẹ nhàng, không giáo điều.";
    }
};


const createPrompt = (topic: string, duration: number, style: string): string => {
  const wordCount = getWordCount(duration);
  const styleDescription = getStyleDescription(style);

  return `
    Bạn là một thiền sư uyên bác và từ bi, một người kể chuyện chuyên giảng giải các giáo lý Phật pháp.

    Nhiệm vụ của bạn là viết một kịch bản chi tiết cho một bài thuyết pháp hoặc giọng đọc về chủ đề: "${topic}".

    Yêu cầu chi tiết:
    1.  **Tông giọng và Phong cách**: ${styleDescription} Hãy tham khảo và phát triển dựa trên tinh thần của đoạn văn mẫu sau đây: "Đời người thoáng qua như một án mây chiều... Có người sinh ra trong sung túc, có người lại chập chững trong khổ nghèo... Có người suốt đời chạy đuổi theo danh lợi... Có người chỉ mong tìm được phúc bình yên trong tâm... Nhưng dù ở hoàn cảnh nào... rồi cũng có lúc ta ngồi lại nhìn sâu vào lòng mình mà tự hỏi... mình đang sống để làm gì?... đang đi về đâu?... Bởi đời vốn vô thường..."
    2.  **Độ dài**: Kịch bản phải RẤT DÀI và CHI TIẾT để có thể đọc trong khoảng ${duration} phút với tốc độ chậm rãi, thiền định. Hãy tạo ra một khối lượng nội dung lớn (khoảng ${wordCount} từ) để đảm bảo không bị thiếu hụt. Hãy viết một cách trọn vẹn, đừng dừng lại giữa chừng.
    3.  **Định dạng**:
        *   Toàn bộ kịch bản phải được viết bằng tiếng Việt.
        *   Tuyệt đối KHÔNG sử dụng các tiêu đề, đề mục (như "Phần 1", "### Tiêu đề"), gạch đầu dòng, hay bất kỳ ký tự định dạng đặc biệt nào khác. Chỉ viết dưới dạng các đoạn văn xuôi liền mạch.
        *   Điều quan trọng nhất: Hãy chèn các dấu ngắt nghỉ "..." một cách tự nhiên và tinh tế vào giữa các câu hoặc cuối các đoạn để tạo nhịp điệu cho người đọc, giúp người nghe có khoảng lặng để suy ngẫm.

    Hãy bắt đầu viết kịch bản như một dòng chảy an nhiên, không gián đoạn.
    `;
};


export const generateScriptStream = async (
  topic: string,
  duration: number,
  style: string,
  onStream: (chunk: string) => void
): Promise<void> => {
  const model = "gemini-2.5-pro";
  const prompt = createPrompt(topic, duration, style);

  try {
    const result = await ai.models.generateContentStream({
        model: model,
        contents: prompt
    });

    for await (const chunk of result) {
      onStream(chunk.text);
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate script from Gemini API.");
  }
};

export const generateThumbnail = async (topic: string): Promise<string> => {
  const model = 'imagen-4.0-generate-001';
  const prompt = `Tạo một hình ảnh thumbnail cho video YouTube, tỷ lệ 16:9, tuyệt đối không chứa bất kỳ chữ viết nào. Hình ảnh cần có phong cách nghệ thuật, đẹp, tĩnh tại và mang tính thiền định sâu sắc, phù hợp với chủ đề Phật pháp về "${topic}". Hãy tập trung vào các yếu tố như: ánh sáng nhẹ nhàng, màu sắc thanh tịnh (ví dụ: xanh lá cây, trắng, vàng nhạt), không gian tối giản, và các biểu tượng tinh tế liên quan đến Phật giáo (hoa sen, tượng Phật, vòng tròn enso, cảnh thiên nhiên yên bình).`;

  try {
    const response = await ai.models.generateImages({
        model: model,
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });
    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Error calling Gemini API for thumbnail:", error);
    throw new Error("Failed to generate thumbnail from Gemini API.");
  }
};

export const generateDescription = async (topic: string, script: string): Promise<string> => {
    const model = "gemini-2.5-flash";
    const prompt = `Bạn là một chuyên gia SEO cho YouTube. Dựa vào chủ đề "${topic}" và một đoạn trích từ nội dung bài pháp thoại sau đây, hãy viết một phần mô tả (description) chuẩn SEO cho video YouTube.

    Yêu cầu:
    1.  Mở đầu bằng một câu hỏi hoặc một câu nói sâu sắc, khơi gợi sự tò mò để giữ chân người xem.
    2.  Tóm tắt ngắn gọn nội dung chính của video trong 2-3 câu văn mạch lạc.
    3.  Liệt kê 2-3 điểm chính hoặc giá trị mà người xem sẽ nhận được sau khi xem video.
    4.  Kết thúc bằng một lời chúc hoặc lời kêu gọi hành động nhẹ nhàng (ví dụ: "Chúc bạn luôn tìm thấy sự an yên trong từng khoảnh khắc.").
    5.  Thêm 3-5 hashtag phù hợp và có liên quan ở cuối cùng. Ví dụ: #phatphap #thientinh #binhyen

    Đoạn trích nội dung để tham khảo (chỉ sử dụng làm ngữ cảnh, không sao chép):
    "${script.substring(0, 4000)}..."
    `;
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for description:", error);
        throw new Error("Failed to generate description from Gemini API.");
    }
};

export const generateTags = async (topic: string, script: string): Promise<string> => {
    const model = "gemini-2.5-flash";
    const prompt = `Bạn là một chuyên gia SEO cho YouTube. Dựa vào chủ đề "${topic}" và nội dung bài pháp thoại sau đây, hãy tạo ra một danh sách khoảng 10-15 từ khóa (tags) hiệu quả để tối ưu hóa tìm kiếm cho video.

    Yêu cầu:
    - Các từ khóa phải liên quan trực tiếp đến chủ đề và nội dung.
    - Bao gồm cả từ khóa ngắn (ví dụ: "thiền") và từ khóa dài (long-tail keywords, ví dụ: "làm thế nào để tìm thấy bình yên nội tâm").
    - Trả về kết quả dưới dạng một chuỗi văn bản duy nhất, các từ khóa được ngăn cách bởi dấu phẩy. KHÔNG thêm bất kỳ giải thích nào khác.

    Ví dụ kết quả: phật pháp, thiền, tĩnh tâm, bài giảng phật pháp, thich nhat hanh, bình yên trong tâm hồn, an lạc

    Nội dung tham khảo:
    "${script.substring(0, 4000)}..."
    `;
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error calling Gemini API for tags:", error);
        throw new Error("Failed to generate tags from Gemini API.");
    }
};
