const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Du lieu mau: 12 san pham, moi san pham co ma, ten, gia va danh muc.
const products = [
  { id: "SP001", name: "Laptop ASUS Vivobook 15", price: 15990000, category: "Laptop", description: "Laptop hoc tap va lam viec voi thiet ke gon nhe, hieu nang on dinh.", icon: "💻", color: "blue", stock: 12, image: "/images/products/sp001.jpg" },
  { id: "SP002", name: "Laptop Lenovo IdeaPad Slim 3", price: 13490000, category: "Laptop", description: "Mau laptop phu hop cho sinh vien, van phong va nhu cau hang ngay.", icon: "💻", color: "violet", stock: 8, image: "/images/products/sp002.jpg" },
  { id: "SP003", name: "iPhone 15 128GB", price: 18990000, category: "Dien thoai", description: "Dien thoai thong minh voi camera sac net va hieu nang manh me.", icon: "📱", color: "pink", stock: 15, image: "/images/products/sp003.jpg" },
  { id: "SP004", name: "Samsung Galaxy A55", price: 8990000, category: "Dien thoai", description: "Smartphone man hinh dep, pin ben va dap ung tot nhu cau giai tri.", icon: "📱", color: "cyan", stock: 20, image: "/images/products/sp004.jpg" },
  { id: "SP005", name: "Tai nghe Sony WH-CH520", price: 1190000, category: "Phu kien", description: "Tai nghe khong day gon nhe, thoi luong pin dai va am thanh ro rang.", icon: "🎧", color: "orange", stock: 30, image: "/images/products/sp005.jpg" },
  { id: "SP006", name: "Chuot Logitech M331", price: 399000, category: "Phu kien", description: "Chuot khong day van hanh yen tinh, thiet ke cong thai hoc.", icon: "🖱️", color: "green", stock: 42, image: "/images/products/sp006.jpg" },
  { id: "SP007", name: "Ban phim co Akko 3068B", price: 1690000, category: "Phu kien", description: "Ban phim co nho gon, ket noi linh hoat va cam giac go tot.", icon: "⌨️", color: "violet", stock: 17, image: "/images/products/sp007.jpg" },
  { id: "SP008", name: "Man hinh LG 24MP400", price: 2790000, category: "Man hinh", description: "Man hinh 24 inch phu hop hoc tap, lam viec va giai tri.", icon: "🖥️", color: "blue", stock: 11, image: "/images/products/sp008.jpg" },
  { id: "SP009", name: "Man hinh Samsung 27 inch", price: 4290000, category: "Man hinh", description: "Khong gian hien thi rong, phu hop da nhiem va lam viec.", icon: "🖥️", color: "cyan", stock: 6, image: "/images/products/sp009.jpg" },
  { id: "SP010", name: "USB Kingston 64GB", price: 189000, category: "Luu tru", description: "Thiet bi luu tru nho gon, tien loi de mang theo.", icon: "💾", color: "green", stock: 50, image: "/images/products/sp010.jpg" },
  { id: "SP011", name: "SSD Kingston NV2 500GB", price: 990000, category: "Luu tru", description: "O cung SSD toc do cao giup nang cap kha nang luu tru.", icon: "💽", color: "orange", stock: 24, image: "/images/products/sp011.jpg" },
  { id: "SP012", name: "Webcam Logitech C920", price: 1790000, category: "Phu kien", description: "Webcam chat luong cao phuc vu hoc truc tuyen va hop video.", icon: "📷", color: "pink", stock: 9, image: "/images/products/sp012.jpg" }
];

const formatPrice = (value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫";
const categories = [...new Set(products.map((product) => product.category))];

app.locals.formatPrice = formatPrice;
app.locals.currentYear = new Date().getFullYear();

// Trang chu
app.get("/", (req, res) => {
  res.render("index", { totalProducts: products.length, categories: categories.length });
});

// Danh sach san pham: GET /products
app.get("/products", (req, res) => {
  res.render("products", {
    products,
    categories,
    pageTitle: "Tất cả sản phẩm",
    description: "Khám phá danh mục sản phẩm công nghệ được tuyển chọn.",
    active: "products"
  });
});

// Chi tiet san pham: GET /products/:id
app.get("/products/:id", (req, res) => {
  const product = products.find((item) => item.id.toLowerCase() === req.params.id.toLowerCase());

  if (!product) {
    return res.status(404).render("not-found", {
      title: "Không tìm thấy sản phẩm",
      message: `Không có sản phẩm mang mã ${req.params.id}.`,
      backUrl: "/products"
    });
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  res.render("detail", { product, relatedProducts });
});

// Tim kiem theo ten: GET /search?name=...
app.get("/search", (req, res) => {
  const keyword = (req.query.name || "").trim();
  const results = keyword
    ? products.filter((product) => product.name.toLocaleLowerCase("vi").includes(keyword.toLocaleLowerCase("vi")))
    : [];

  res.render("results", {
    products: results,
    heading: "Kết quả tìm kiếm",
    description: keyword ? `Kết quả phù hợp với từ khóa “${keyword}”.` : "Nhập tên sản phẩm để bắt đầu tìm kiếm.",
    keyword,
    mode: "search",
    emptyMessage: keyword ? "Không tìm thấy sản phẩm phù hợp với từ khóa này." : "Bạn chưa nhập từ khóa tìm kiếm."
  });
});

// Loc theo gia: GET /filter?maxPrice=...
app.get("/filter", (req, res) => {
  const rawMaxPrice = (req.query.maxPrice || "").trim();
  const maxPrice = Number(rawMaxPrice);
  const validPrice = rawMaxPrice !== "" && Number.isFinite(maxPrice) && maxPrice >= 0;
  const results = validPrice ? products.filter((product) => product.price <= maxPrice) : [];

  res.render("results", {
    products: results,
    heading: "Lọc sản phẩm theo giá",
    description: validPrice
      ? `Các sản phẩm có giá không vượt quá ${formatPrice(maxPrice)}.`
      : "Nhập mức giá tối đa để lọc sản phẩm.",
    keyword: rawMaxPrice,
    mode: "filter",
    emptyMessage: validPrice
      ? "Không có sản phẩm nào nằm trong mức giá bạn chọn."
      : "Vui lòng nhập mức giá hợp lệ lớn hơn hoặc bằng 0."
  });
});

// Xu ly cac duong dan khong ton tai
app.use((req, res) => {
  res.status(404).render("not-found", {
    title: "Trang không tồn tại",
    message: "Đường dẫn bạn truy cập không hợp lệ hoặc đã được thay đổi.",
    backUrl: "/"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`KHOI TECH đang chạy tại cổng ${PORT}`);
});
