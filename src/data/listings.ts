export type Listing = {
  id: string
  title: string
  category: string
  price: number
  condition: string
  conditionShort: string
  location: string
  sellerKind: 'Sinh viên' | 'Cửa hàng'
  sellerName?: string
  sellerEmail?: string
  sellerEmailVerified?: boolean
  description: string
  descriptionLong: string
  image: string
  imageAlt: string
}

export const categories = [
  'Tất cả',
  'Giáo trình',
  'Máy tính',
  'Vở và giấy',
  'Dụng cụ học tập',
]

export const listings: Listing[] = [
  {
    id: 'giao-trinh-marketing',
    title: 'Giáo trình Marketing căn bản',
    category: 'Giáo trình',
    price: 50000,
    condition: 'Đã qua sử dụng · còn tốt',
    conditionShort: 'Còn tốt',
    location: 'Quận 4',
    sellerKind: 'Sinh viên',
    description: 'Có ghi chú một số chương, tình trạng được mô tả trong tin.',
    descriptionLong: 'Giáo trình có ghi chú một số chương. Vui lòng xem ảnh và hỏi người đăng để xác nhận tình trạng, phiên bản và giá trước khi giao dịch.',
    image: 'images/products/giao-trinh-marketing.jpg',
    imageAlt: 'Giáo trình Marketing đặt trên bàn học',
  },
  {
    id: 'may-tinh-casio',
    title: 'Máy tính Casio fx-580VN X',
    category: 'Máy tính',
    price: 280000,
    condition: 'Đã qua sử dụng · còn tốt',
    conditionShort: 'Còn tốt',
    location: 'Quận 7',
    sellerKind: 'Sinh viên',
    description: 'Máy tính cầm tay, phù hợp mang theo khi đi học.',
    descriptionLong: 'Thông tin sản phẩm trên StuMarket chưa được xác nhận. Vui lòng hỏi người bán về tình trạng và giá trước khi giao dịch.',
    image: 'images/products/may-tinh-casio.jpg',
    imageAlt: 'Máy tính khoa học đặt cạnh vở học tập',
  },
  {
    id: 'vo-so-tay',
    title: 'Bộ vở ghi và bút gel',
    category: 'Vở và giấy',
    price: 45000,
    condition: 'Mới',
    conditionShort: 'Mới',
    location: 'An Phú Đông',
    sellerKind: 'Cửa hàng',
    description: 'Vở ghi và bút viết dùng cho học tập hằng ngày.',
    descriptionLong: 'Vui lòng liên hệ cửa hàng để xác nhận sản phẩm còn hàng và tình trạng trước khi mua.',
    image: 'images/products/vo-so-tay.jpg',
    imageAlt: 'Vở xoắn và bút gel trên kệ văn phòng phẩm',
  },
  {
    id: 'giao-trinh-toan-cao-cap',
    title: 'Giáo trình Toán cao cấp',
    category: 'Giáo trình',
    price: 60000,
    condition: 'Đã qua sử dụng · có ghi chú',
    conditionShort: 'Có ghi chú',
    location: 'Quận 12',
    sellerKind: 'Sinh viên',
    description: 'Giáo trình có ghi chú; xem ảnh để biết tình trạng cụ thể.',
    descriptionLong: 'Giáo trình dùng trong học tập, có ghi chú. Hãy hỏi người bán để xác nhận phiên bản và tình trạng trước khi hẹn nhận.',
    image: 'images/products/giao-trinh-toan-cao-cap.jpg',
    imageAlt: 'Sách toán học đặt cùng bút trên bàn học',
  },
  {
    id: 'nguyen-ly-ke-toan',
    title: 'Giáo trình Nguyên lý kế toán',
    category: 'Giáo trình',
    price: 55000,
    condition: 'Đã qua sử dụng · còn tốt',
    conditionShort: 'Còn tốt',
    location: 'Quận 4',
    sellerKind: 'Sinh viên',
    description: 'Sách học tập đã qua sử dụng, xem ảnh để kiểm tra.',
    descriptionLong: 'Vui lòng xem ảnh và hỏi người bán để xác nhận tình trạng, phiên bản và thông tin trước khi giao dịch.',
    image: 'images/products/nguyen-ly-ke-toan.jpg',
    imageAlt: 'Giáo trình Nguyên lý kế toán đặt trên bàn',
  },
  {
    id: 'dung-cu-ve-ky-thuat',
    title: 'Bộ dụng cụ vẽ kỹ thuật',
    category: 'Dụng cụ học tập',
    price: 75000,
    condition: 'Đã qua sử dụng · còn tốt',
    conditionShort: 'Còn tốt',
    location: 'Quận 7',
    sellerKind: 'Cửa hàng',
    description: 'Bộ thước, compa và bút chì kỹ thuật.',
    descriptionLong: 'Vui lòng liên hệ cửa hàng để xác nhận bộ dụng cụ còn hàng và giá trước khi mua.',
    image: 'images/products/dung-cu-ve-ky-thuat.jpg',
    imageAlt: 'Thước kẻ và compa đặt trên giấy vẽ kỹ thuật',
  },
]
