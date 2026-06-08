// data/courses.js — Course data + Features data (v3 – 19 khoá học)

const courses = [

  // ── LẬP TRÌNH ──
  {
    emoji:'🐍', color:'#3776ab', tag:'Lập trình', name:'Python cơ bản đến nâng cao',
    desc:'Học Python từ zero – xây dựng automation, data và web apps thực chiến.',
    lessons:42, progress:78, level:'Cơ bản', rating:4.9, students:12400,
    duration:'28 giờ', instructor:'Nguyễn Minh Tú', price:'Miễn phí',
    videos:[
      {title:'Giới thiệu Python & cài đặt môi trường', yt:'_uQrJ0TkZlc', dur:'12:30'},
      {title:'Biến, kiểu dữ liệu và toán tử', yt:'kqtD5dpn9C8', dur:'18:45'},
      {title:'Câu lệnh điều kiện if/else', yt:'DZwmZ8Usvnk', dur:'15:20'},
      {title:'Vòng lặp for và while', yt:'94UHCEmprCY', dur:'20:10'},
      {title:'Hàm (function) trong Python', yt:'9Os0o3wzS_I', dur:'22:00'},
    ],
    syllabus:[
      {title:'Giới thiệu Python', lessons:4, free:true},
      {title:'Biến & kiểu dữ liệu', lessons:5, free:true},
      {title:'Vòng lặp & điều kiện', lessons:6, free:true},
      {title:'Hàm & module', lessons:5, free:false},
      {title:'OOP trong Python', lessons:7, free:false},
      {title:'File I/O', lessons:5, free:false},
      {title:'Web Scraping', lessons:5, free:false},
      {title:'Dự án cuối khoá', lessons:5, free:false},
    ],
    quiz:[
      {q:'List comprehension nào đúng cú pháp Python?', opts:['[x*2 for x in range(5)]','(x*2 for x in range(5))','[for x: x*2]','list(x*2,range(5))'], ans:0, explain:'[x*2 for x in range(5)] là cú pháp list comprehension chuẩn.'},
      {q:'Decorator trong Python dùng để làm gì?', opts:['Tạo vòng lặp','Bọc và mở rộng hàm','Khai báo biến','Xử lý lỗi'], ans:1, explain:'Decorator bọc hàm để thêm chức năng mà không sửa code gốc.'},
      {q:'Sự khác biệt giữa == và is trong Python?', opts:['Không có','== giá trị, is địa chỉ bộ nhớ','is giá trị, == địa chỉ','Chỉ dùng với số'], ans:1, explain:'== so sánh giá trị, is so sánh địa chỉ bộ nhớ.'},
    ],
    reviews:[
      {avatar:'🧑', name:'Trần Văn B', star:5, text:'Khoá học rất chất lượng, giảng viên giải thích rõ ràng!'},
      {avatar:'👩', name:'Lê Thị C', star:5, text:'Áp dụng vào công việc thực tế ngay. Rất recommend!'},
      {avatar:'🧑‍💻', name:'Phạm D', star:4, text:'Nội dung tốt, thêm bài tập thực hành sẽ tuyệt hơn.'},
    ],
    overview:'Khoá học Python toàn diện nhất cho người mới bắt đầu đến trung cấp. Bạn sẽ nắm vững cú pháp, tư duy lập trình và xây dựng 5 dự án thực tế.'
  },
  {
    emoji:'🌐', color:'#6c63ff', tag:'Lập trình', name:'JavaScript Full-Stack',
    desc:'React, Node.js, database – xây dựng ứng dụng web hoàn chỉnh từ A–Z.',
    lessons:64, progress:60, level:'Trung cấp', rating:4.9, students:15600,
    duration:'42 giờ', instructor:'Hoàng Đức Thành', price:'799.000đ',
    videos:[
      {title:'JavaScript ES6+ cơ bản', yt:'NCwa_xi0Uuc', dur:'25:00'},
      {title:'Array methods: map, filter, reduce', yt:'rRgD1yVwIvE', dur:'20:15'},
      {title:'React cơ bản – Components & Props', yt:'w7ejDZ8SWv8', dur:'30:00'},
      {title:'React Hooks – useState & useEffect', yt:'O6P86uwfdR0', dur:'28:30'},
      {title:'Node.js & Express REST API', yt:'Oe421EPjeBE', dur:'35:00'},
    ],
    syllabus:[
      {title:'JavaScript ES6+', lessons:8, free:true},
      {title:'React cơ bản', lessons:10, free:true},
      {title:'React Hooks', lessons:8, free:true},
      {title:'Node.js & Express', lessons:10, free:false},
      {title:'MongoDB', lessons:8, free:false},
      {title:'REST API', lessons:8, free:false},
      {title:'Authentication', lessons:7, free:false},
      {title:'Deploy lên cloud', lessons:5, free:false},
    ],
    quiz:[
      {q:'typeof null trong JavaScript trả về gì?', opts:['"null"','"undefined"','"object"','"boolean"'], ans:2, explain:'Đây là bug nổi tiếng: typeof null === "object".'},
      {q:'Arrow function khác function thường ở điểm nào?', opts:['Tốc độ','Cách bind this','Số tham số','Kiểu trả về'], ans:1, explain:'Arrow function kế thừa this từ scope ngoài (lexical this).'},
      {q:'Promise.all() hoạt động như thế nào?', opts:['Tuần tự','Song song, chờ tất cả','Chỉ promise đầu','Bỏ qua lỗi'], ans:1, explain:'Promise.all() chạy song song và resolve khi tất cả xong.'},
    ],
    reviews:[
      {avatar:'👨‍🎓', name:'Nguyễn A', star:5, text:'Khoá học giúp mình xin được việc Full-Stack dev sau 4 tháng!'},
      {avatar:'👩‍💻', name:'Trần B', star:5, text:'Nội dung cực kỳ thực tế, dự án cuối khoá rất ấn tượng.'},
    ],
    overview:'Khoá học Full-Stack toàn diện nhất. Xây dựng ứng dụng web đầy đủ tính năng từ frontend React đến backend Node.js và database MongoDB.'
  },
  {
    emoji:'📱', color:'#ffc853', tag:'Lập trình', name:'React Native Mobile App',
    desc:'Phát triển ứng dụng iOS và Android với một codebase duy nhất.',
    lessons:48, progress:10, level:'Nâng cao', rating:4.6, students:4300,
    duration:'32 giờ', instructor:'Phạm Quốc Huy', price:'999.000đ',
    videos:[
      {title:'Setup React Native & Expo', yt:'0-S5a0eXPoc', dur:'18:00'},
      {title:'Navigation với React Navigation', yt:'OmQCU-3KPms', dur:'24:00'},
      {title:'State Management với Redux', yt:'CVpUuw9XSjY', dur:'28:00'},
      {title:'Kết nối REST API', yt:'6x9-zAGF3gM', dur:'20:00'},
      {title:'Push Notifications', yt:'W_9XZYTY_Tc', dur:'16:00'},
    ],
    syllabus:[
      {title:'Setup môi trường', lessons:5, free:true},
      {title:'Navigation', lessons:6, free:true},
      {title:'State Management', lessons:8, free:true},
      {title:'API Integration', lessons:7, free:false},
      {title:'Push Notifications', lessons:5, free:false},
      {title:'Camera & GPS', lessons:6, free:false},
      {title:'App Store Deploy', lessons:5, free:false},
      {title:'Dự án E-commerce', lessons:6, free:false},
    ],
    quiz:[
      {q:'React Native render gì khác so với React Web?', opts:['HTML elements','Native components','SVG','Canvas'], ans:1, explain:'React Native render native UI components thay vì HTML.'},
      {q:'Expo là gì?', opts:['Thư viện UI','Framework/toolchain cho React Native','Database','Build tool'], ans:1, explain:'Expo là toolchain giúp phát triển React Native nhanh hơn.'},
      {q:'StyleSheet.create() dùng để làm gì?', opts:['Tạo CSS file','Tối ưu style performance','Import style','Xoá style'], ans:1, explain:'StyleSheet.create() giúp React Native tối ưu hoá style khi render.'},
    ],
    reviews:[
      {avatar:'👨', name:'Minh T', star:5, text:'App của mình đã lên App Store sau khoá học này!'},
      {avatar:'👩', name:'Hoa N', star:4, text:'Rất thực tế, chỉ cần thêm ví dụ về Firebase.'},
    ],
    overview:'Học cách xây dựng ứng dụng di động đa nền tảng với React Native. Kết thúc khoá, bạn có app E-commerce hoàn chỉnh trên cả iOS và Android.'
  },
  {
    emoji:'🤖', color:'#ff6b9d', tag:'Lập trình', name:'Machine Learning thực chiến',
    desc:'Từ hồi quy tuyến tính đến mạng neural – học có dự án thực tế.',
    lessons:72, progress:35, level:'Nâng cao', rating:4.8, students:9100,
    duration:'50 giờ', instructor:'TS. Lê Văn Nam', price:'1.299.000đ',
    videos:[
      {title:'Toán học cho ML – Linear Algebra', yt:'fNk_zzaMoSs', dur:'32:00'},
      {title:'Supervised Learning cơ bản', yt:'cfj6yaYmxXk', dur:'28:00'},
      {title:'Neural Networks từ đầu', yt:'aircAruvnKk', dur:'35:00'},
      {title:'TensorFlow & Keras thực chiến', yt:'tPYj3fFJGjk', dur:'40:00'},
      {title:'Computer Vision với CNN', yt:'2-Ol7ZB0MmU', dur:'38:00'},
    ],
    syllabus:[
      {title:'Math cho ML', lessons:8, free:true},
      {title:'Supervised Learning', lessons:10, free:true},
      {title:'Unsupervised Learning', lessons:8, free:false},
      {title:'Neural Networks', lessons:10, free:false},
      {title:'TensorFlow/Keras', lessons:10, free:false},
      {title:'NLP cơ bản', lessons:8, free:false},
      {title:'Computer Vision', lessons:10, free:false},
      {title:'MLOps cơ bản', lessons:8, free:false},
    ],
    quiz:[
      {q:'Overfitting là gì?', opts:['Model học quá ít','Model học thuộc dữ liệu train, kém trên test','Model quá đơn giản','Dữ liệu không đủ'], ans:1, explain:'Overfitting: model quá phức tạp, ghi nhớ thay vì học tổng quát.'},
      {q:'Gradient Descent dùng để làm gì?', opts:['Tạo dữ liệu','Tối ưu hoá weights','Đọc dữ liệu','Visualize model'], ans:1, explain:'Gradient Descent tối ưu weights bằng cách giảm dần loss function.'},
      {q:'Activation function ReLU trả về gì?', opts:['max(0,x)','min(0,x)','1/(1+e^-x)','x^2'], ans:0, explain:'ReLU(x) = max(0,x) – đơn giản và hiệu quả với deep networks.'},
    ],
    reviews:[
      {avatar:'👨‍🔬', name:'Hùng K', star:5, text:'Sau khoá này mình build được model NLP cho công ty!'},
      {avatar:'👩‍💻', name:'Lan P', star:5, text:'Giảng viên giải thích toán học rất dễ hiểu.'},
    ],
    overview:'Khoá học Machine Learning thực chiến với Python. Hiểu sâu thuật toán, triển khai mô hình thực tế và học cách đưa AI vào sản phẩm.'
  },
  {
    emoji:'☁️', color:'#00b4d8', tag:'Lập trình', name:'Cloud & DevOps với AWS',
    desc:'Docker, Kubernetes, CI/CD và deploy ứng dụng lên AWS chuyên nghiệp.',
    lessons:55, progress:0, level:'Nâng cao', rating:4.7, students:5800,
    duration:'38 giờ', instructor:'Trần Bảo Long', price:'1.099.000đ',
    videos:[
      {title:'Cloud computing là gì? Giới thiệu AWS', yt:'a9__D53WsUs', dur:'20:00'},
      {title:'Docker cơ bản – containers', yt:'3c-iBn73dDE', dur:'28:00'},
      {title:'Kubernetes từ đầu', yt:'s_o8dwzRlu4', dur:'35:00'},
      {title:'CI/CD với GitHub Actions', yt:'R8_veQiYBjI', dur:'25:00'},
      {title:'Deploy Node.js lên AWS EC2', yt:'oHAQ3TznqhI', dur:'30:00'},
    ],
    syllabus:[
      {title:'Giới thiệu Cloud & AWS', lessons:6, free:true},
      {title:'Docker & Containerization', lessons:8, free:true},
      {title:'Kubernetes', lessons:8, free:false},
      {title:'CI/CD Pipeline', lessons:7, free:false},
      {title:'AWS Services (EC2, S3, RDS)', lessons:10, free:false},
      {title:'Monitoring & Logging', lessons:6, free:false},
      {title:'Security trên Cloud', lessons:5, free:false},
      {title:'Dự án triển khai thực tế', lessons:5, free:false},
    ],
    quiz:[
      {q:'Docker container khác VM ở điểm nào?', opts:['Nhanh hơn, nhẹ hơn, chia sẻ OS kernel','Chậm hơn, nặng hơn','Không khác biệt','Chỉ chạy trên Linux'], ans:0, explain:'Container nhẹ hơn VM vì chia sẻ OS kernel, không cần emulate full OS.'},
      {q:'CI/CD viết tắt của gì?', opts:['Code Integration/Deployment','Continuous Integration/Continuous Delivery','Cloud Infrastructure/Deployment','Central Interface/Dashboard'], ans:1, explain:'CI/CD = Continuous Integration / Continuous Delivery.'},
      {q:'Kubernetes Pod là gì?', opts:['Server vật lý','Nhóm containers nhỏ nhất có thể deploy','Cluster manager','Load balancer'], ans:1, explain:'Pod là đơn vị nhỏ nhất trong Kubernetes, chứa một hoặc nhiều containers.'},
    ],
    reviews:[
      {avatar:'👨‍💻', name:'Tuấn A', star:5, text:'Mình đã pass AWS Solutions Architect sau khoá này!'},
      {avatar:'👩', name:'Mai B', star:4, text:'Rất thực tế, cần có AWS account để lab.'},
    ],
    overview:'Khoá học DevOps toàn diện từ Docker đến Kubernetes và AWS. Tự động hoá quy trình phát triển và triển khai ứng dụng quy mô lớn.'
  },

  // ── THIẾT KẾ ──
  {
    emoji:'🎨', color:'#ff6b9d', tag:'Thiết kế', name:'UI/UX Design hiện đại',
    desc:'Tư duy thiết kế, Figma, prototype và design system chuyên nghiệp.',
    lessons:38, progress:45, level:'Trung cấp', rating:4.8, students:8700,
    duration:'26 giờ', instructor:'Vũ Phương Linh', price:'699.000đ',
    videos:[
      {title:'Design Thinking là gì?', yt:'gHGN6oto2aQ', dur:'15:00'},
      {title:'Nghiên cứu người dùng thực tế', yt:'LkHURRD8SqM', dur:'20:00'},
      {title:'Figma cơ bản – Auto Layout', yt:'Cx2dkpBxst8', dur:'25:00'},
      {title:'Prototype & Animation trong Figma', yt:'FTFaQWZBqQ8', dur:'22:00'},
      {title:'Xây dựng Design System', yt:'EK-pHkc5EL4', dur:'30:00'},
    ],
    syllabus:[
      {title:'Design Thinking', lessons:4, free:true},
      {title:'Nghiên cứu người dùng', lessons:5, free:true},
      {title:'Wireframing', lessons:5, free:true},
      {title:'Figma cơ bản', lessons:6, free:false},
      {title:'Prototype & Animation', lessons:5, free:false},
      {title:'Design System', lessons:6, free:false},
      {title:'Accessibility', lessons:4, free:false},
      {title:'Portfolio thực chiến', lessons:3, free:false},
    ],
    quiz:[
      {q:'UX Design tập trung vào điều gì?', opts:['Màu sắc đẹp','Trải nghiệm người dùng','Tốc độ load','Animation'], ans:1, explain:'UX tập trung vào toàn bộ trải nghiệm của người dùng.'},
      {q:'Wireframe là gì?', opts:['Bản phác thảo sơ bộ layout','Bản thiết kế màu sắc','Code frontend','File export Figma'], ans:0, explain:'Wireframe là bản phác thảo đơn giản thể hiện bố cục.'},
      {q:'Design System gồm những gì?', opts:['Chỉ màu sắc','Chỉ fonts','Colors, typography, components, spacing, guidelines','Chỉ icons'], ans:2, explain:'Design System là bộ quy tắc và components nhất quán cho toàn bộ sản phẩm.'},
    ],
    reviews:[
      {avatar:'👩‍🎨', name:'Hà M', star:5, text:'Sau khoá này portfolio của mình xin được việc Senior Designer!'},
      {avatar:'🧑', name:'Đức T', star:5, text:'Figma mình học được rất nhiều tricks hay.'},
    ],
    overview:'Khoá học UI/UX từ tư duy đến công cụ. Học nghiên cứu người dùng, wireframe, prototype và design system hoàn chỉnh.'
  },
  {
    emoji:'✏️', color:'#f72585', tag:'Thiết kế', name:'Graphic Design với Adobe',
    desc:'Photoshop, Illustrator, InDesign – thiết kế đồ hoạ chuyên nghiệp từ A–Z.',
    lessons:45, progress:0, level:'Cơ bản', rating:4.7, students:11200,
    duration:'30 giờ', instructor:'Nguyễn Thu Hà', price:'599.000đ',
    videos:[
      {title:'Photoshop cho người mới bắt đầu', yt:'IyR_uYsUdw0', dur:'28:00'},
      {title:'Illustrator – Vector graphics', yt:'IBouhf4seWE', dur:'25:00'},
      {title:'Typography & Font chữ', yt:'sByzHoiYFX0', dur:'18:00'},
      {title:'Color Theory – Lý thuyết màu sắc', yt:'_2LLXnUdUIc', dur:'15:00'},
      {title:'InDesign – Layout ấn phẩm', yt:'V7JuAcHnywQ', dur:'22:00'},
    ],
    syllabus:[
      {title:'Giới thiệu Graphic Design', lessons:4, free:true},
      {title:'Photoshop cơ bản', lessons:8, free:true},
      {title:'Illustrator & Vector', lessons:8, free:false},
      {title:'Typography', lessons:5, free:false},
      {title:'Color Theory', lessons:5, free:false},
      {title:'InDesign Layout', lessons:6, free:false},
      {title:'Brand Identity', lessons:5, free:false},
      {title:'Dự án portfolio', lessons:4, free:false},
    ],
    quiz:[
      {q:'CMYK dùng trong trường hợp nào?', opts:['Thiết kế web','In ấn','Màn hình','Video'], ans:1, explain:'CMYK là không gian màu dùng cho in ấn.'},
      {q:'Vector graphic khác raster ở điểm gì?', opts:['Nhỏ hơn','Phóng to không vỡ hạt','Nhiều màu hơn','Khó edit hơn'], ans:1, explain:'Vector dùng toán học nên phóng to bao nhiêu cũng không vỡ.'},
      {q:'Font Serif có đặc điểm gì?', opts:['Không có chân','Có chân nhỏ ở cuối nét','Chỉ in hoa','Monospace'], ans:1, explain:'Serif fonts có chân nhỏ ở cuối nét chữ, như Times New Roman.'},
    ],
    reviews:[
      {avatar:'🎨', name:'Lan H', star:5, text:'Mình đã tự làm được poster và brochure cho công ty!'},
      {avatar:'👨‍🎨', name:'Bình N', star:4, text:'Học được nhiều kỹ thuật Photoshop hay.'},
    ],
    overview:'Khoá học thiết kế đồ hoạ toàn diện với Adobe. Từ Photoshop, Illustrator đến InDesign chuyên nghiệp.'
  },
  {
    emoji:'🎬', color:'#7209b7', tag:'Thiết kế', name:'Motion Design & After Effects',
    desc:'Tạo animation, motion graphics và video intro chuyên nghiệp.',
    lessons:36, progress:0, level:'Trung cấp', rating:4.6, students:3900,
    duration:'24 giờ', instructor:'Trần Hoàng Phúc', price:'799.000đ',
    videos:[
      {title:'After Effects giao diện cơ bản', yt:'udCHgNgdkOU', dur:'20:00'},
      {title:'Keyframe & Animation cơ bản', yt:'ADC32voCH1U', dur:'25:00'},
      {title:'Motion Typography', yt:'gGQy_zPD_eY', dur:'22:00'},
      {title:'Logo Animation', yt:'EkT5VW48RuA', dur:'28:00'},
      {title:'Hiệu ứng chuyển cảnh', yt:'7mPFKNq0D4Y', dur:'18:00'},
    ],
    syllabus:[
      {title:'Giới thiệu Motion Design', lessons:3, free:true},
      {title:'After Effects cơ bản', lessons:6, free:true},
      {title:'Keyframes & Easing', lessons:5, free:false},
      {title:'Motion Typography', lessons:5, free:false},
      {title:'Logo & Icon Animation', lessons:5, free:false},
      {title:'Particle Effects', lessons:5, free:false},
      {title:'Video Compositing', lessons:4, free:false},
      {title:'Export & Delivery', lessons:3, free:false},
    ],
    quiz:[
      {q:'Keyframe trong animation là gì?', opts:['Loại font','Điểm đánh dấu trạng thái tại thời điểm cụ thể','Loại hiệu ứng','Frame đặc biệt'], ans:1, explain:'Keyframe đánh dấu giá trị thuộc tính tại một thời điểm.'},
      {q:'FPS là gì?', opts:['File Per Second','Frames Per Second','Font Per Size','Filter Processing Speed'], ans:1, explain:'FPS = Frames Per Second – số khung hình mỗi giây.'},
      {q:'Easing trong animation dùng để làm gì?', opts:['Tăng FPS','Làm chuyển động tự nhiên hơn','Giảm file size','Thêm màu sắc'], ans:1, explain:'Easing điều chỉnh tốc độ animation, giúp chuyển động mượt và tự nhiên.'},
    ],
    reviews:[
      {avatar:'🎬', name:'Khánh V', star:5, text:'Làm được intro YouTube rất xịn nhờ khoá này!'},
      {avatar:'👩', name:'Ngọc T', star:4, text:'Giảng viên dạy rất chi tiết, cần máy tính mạnh.'},
    ],
    overview:'Khoá học Motion Design từ cơ bản đến nâng cao với After Effects. Tạo animation, motion graphics hấp dẫn cho video và quảng cáo.'
  },

  // ── DATA & AI ──
  {
    emoji:'📊', color:'#00e5b0', tag:'Data', name:'Data Science & Analytics',
    desc:'Phân tích dữ liệu với Python, Pandas và trực quan hoá chuyên sâu.',
    lessons:56, progress:20, level:'Nâng cao', rating:4.7, students:6200,
    duration:'40 giờ', instructor:'TS. Phạm Minh Châu', price:'1.199.000đ',
    videos:[
      {title:'NumPy cơ bản', yt:'QUT1VHiLmmI', dur:'22:00'},
      {title:'Pandas – xử lý dữ liệu', yt:'vmEHCJofslg', dur:'30:00'},
      {title:'Matplotlib & Seaborn', yt:'a9UrKTVEynQ', dur:'25:00'},
      {title:'SQL cho Data Analyst', yt:'27axs9dO7AE', dur:'35:00'},
      {title:'Dashboard với Plotly', yt:'hSPmj7mK6ng', dur:'28:00'},
    ],
    syllabus:[
      {title:'NumPy cơ bản', lessons:6, free:true},
      {title:'Pandas nâng cao', lessons:8, free:true},
      {title:'Matplotlib & Seaborn', lessons:7, free:false},
      {title:'Statistics', lessons:7, free:false},
      {title:'Machine Learning cơ bản', lessons:8, free:false},
      {title:'SQL cho Data', lessons:8, free:false},
      {title:'Dashboard với Plotly', lessons:7, free:false},
      {title:'Dự án thực tế', lessons:5, free:false},
    ],
    quiz:[
      {q:'Pandas DataFrame là gì?', opts:['Loại chart','Cấu trúc dữ liệu 2D như bảng','Thuật toán ML','Kiểu dữ liệu Python'], ans:1, explain:'DataFrame là cấu trúc 2 chiều với hàng và cột, giống bảng Excel.'},
      {q:'Correlation coefficient nằm trong khoảng nào?', opts:['0 đến 1','-1 đến 1','0 đến 100','-100 đến 100'], ans:1, explain:'Correlation (r) từ -1 đến 1.'},
      {q:'Overfitting xảy ra khi nào?', opts:['Model quá đơn giản','Model học thuộc training data','Thiếu dữ liệu','Học quá nhanh'], ans:1, explain:'Overfitting: model ghi nhớ noise thay vì học pattern tổng quát.'},
    ],
    reviews:[
      {avatar:'📊', name:'Dũng P', star:5, text:'Khoá học giúp mình chuyển ngành sang Data Analyst thành công!'},
      {avatar:'👩‍🔬', name:'Hương L', star:5, text:'SQL phần rất hay, áp dụng được ngay.'},
    ],
    overview:'Khoá học Data Science từ A–Z. Từ phân tích cơ bản đến Machine Learning, bạn làm việc với dữ liệu thực tế và xây dựng dashboard chuyên nghiệp.'
  },
  {
    emoji:'🧠', color:'#9b5de5', tag:'Data', name:'AI Prompting & ChatGPT nâng cao',
    desc:'Làm chủ ChatGPT, Claude, Gemini – tăng năng suất 10x với AI.',
    lessons:28, progress:0, level:'Cơ bản', rating:4.9, students:38000,
    duration:'18 giờ', instructor:'Nguyễn Thế Vinh', price:'399.000đ',
    videos:[
      {title:'Prompt Engineering cơ bản', yt:'1bUy-1hGZpI', dur:'18:00'},
      {title:'Chain-of-thought prompting', yt:'LE4rzpPsBFw', dur:'15:00'},
      {title:'AI cho viết lách & content', yt:'4pcg8sKmHgA', dur:'20:00'},
      {title:'AI cho lập trình & debug', yt:'VznoKyh6AXs', dur:'22:00'},
      {title:'Xây dựng workflow AI tự động', yt:'qn_SSN6OVFY', dur:'25:00'},
    ],
    syllabus:[
      {title:'Hiểu cách LLM hoạt động', lessons:3, free:true},
      {title:'Prompt Engineering cơ bản', lessons:4, free:true},
      {title:'Advanced prompting techniques', lessons:5, free:false},
      {title:'AI cho Content & Marketing', lessons:4, free:false},
      {title:'AI cho Lập trình', lessons:4, free:false},
      {title:'AI cho Phân tích dữ liệu', lessons:3, free:false},
      {title:'Tự động hoá với AI', lessons:3, free:false},
      {title:'Xây dựng GPT cá nhân', lessons:2, free:false},
    ],
    quiz:[
      {q:'Zero-shot prompting là gì?', opts:['Hỏi AI 0 lần','Không cung cấp ví dụ, hỏi thẳng','Hỏi nhiều lần','Chỉ dùng câu ngắn'], ans:1, explain:'Zero-shot = Không cần ví dụ, yêu cầu AI trực tiếp thực hiện task.'},
      {q:'Chain-of-Thought prompting dùng để làm gì?', opts:['Nhanh hơn','Yêu cầu AI suy luận từng bước','Rẻ hơn','Ngắn gọn hơn'], ans:1, explain:'CoT yêu cầu AI "think step by step", cải thiện độ chính xác.'},
      {q:'Temperature trong AI model ảnh hưởng đến gì?', opts:['Tốc độ','Độ sáng tạo của output','Độ dài câu trả lời','Chi phí API'], ans:1, explain:'Temperature cao = sáng tạo hơn. Temperature thấp = chính xác, nhất quán hơn.'},
    ],
    reviews:[
      {avatar:'🤖', name:'Khoa N', star:5, text:'Năng suất làm việc tăng gấp đôi sau khi học cách dùng AI!'},
      {avatar:'✍️', name:'Linh T', star:5, text:'Viết content nhanh hơn 5 lần nhờ AI prompting.'},
    ],
    overview:'Khoá học làm chủ AI tools từ ChatGPT đến Claude. Prompt engineering, workflow tự động hoá và ứng dụng AI vào công việc.'
  },

  // ── KINH DOANH ──
  {
    emoji:'📈', color:'#f77f00', tag:'Kinh doanh', name:'Digital Marketing toàn diện',
    desc:'SEO, Google Ads, Facebook Ads, content marketing – tăng trưởng doanh số thực chiến.',
    lessons:52, progress:0, level:'Cơ bản', rating:4.8, students:18900,
    duration:'35 giờ', instructor:'Lê Thanh Tùng', price:'799.000đ',
    videos:[
      {title:'Digital Marketing Overview 2025', yt:'nU-IIXBWlS4', dur:'18:00'},
      {title:'SEO On-page cơ bản', yt:'DvwS7cV9GmQ', dur:'25:00'},
      {title:'Google Ads từ A–Z', yt:'Mj1UOgeOKtw', dur:'30:00'},
      {title:'Facebook & Instagram Ads', yt:'96_PwL51vVg', dur:'28:00'},
      {title:'Content Marketing & Copywriting', yt:'7aVZqUGbQfY', dur:'22:00'},
    ],
    syllabus:[
      {title:'Tổng quan Digital Marketing', lessons:5, free:true},
      {title:'SEO & Content', lessons:8, free:true},
      {title:'Google Ads (SEM)', lessons:8, free:false},
      {title:'Facebook & Instagram Ads', lessons:8, free:false},
      {title:'Email Marketing', lessons:6, free:false},
      {title:'Analytics & Đo lường', lessons:7, free:false},
      {title:'Social Media Strategy', lessons:6, free:false},
      {title:'Case study thực tế', lessons:4, free:false},
    ],
    quiz:[
      {q:'CTR là viết tắt của gì?', opts:['Click Through Rate','Cost To Revenue','Content Traffic Rate','Customer Tracking Record'], ans:0, explain:'CTR = Click Through Rate = Clicks / Impressions × 100%.'},
      {q:'SEO On-page bao gồm điều gì?', opts:['Backlink building','Tối ưu nội dung & kỹ thuật trên website','Quảng cáo Google','Social media'], ans:1, explain:'On-page SEO: tối ưu nội dung, title tags, meta description ngay trên website.'},
      {q:'Conversion Rate là gì?', opts:['Số lần hiển thị quảng cáo','Tỷ lệ người dùng thực hiện hành động mục tiêu','Tổng chi phí','Số followers'], ans:1, explain:'Conversion Rate = Số chuyển đổi / Tổng lượt truy cập × 100%.'},
    ],
    reviews:[
      {avatar:'📈', name:'Hải N', star:5, text:'Tăng doanh thu website lên 3x sau 2 tháng áp dụng!'},
      {avatar:'👩‍💼', name:'Thu A', star:5, text:'Khoá học rất chi tiết và thực tế.'},
    ],
    overview:'Khoá học Digital Marketing toàn diện. Từ SEO, Google Ads đến content marketing – tăng trưởng doanh số thực chiến.'
  },
  {
    emoji:'💼', color:'#e9c46a', tag:'Kinh doanh', name:'Khởi nghiệp & Startup',
    desc:'Từ ý tưởng đến MVP – xây dựng startup thành công với Lean Startup.',
    lessons:40, progress:0, level:'Trung cấp', rating:4.7, students:7500,
    duration:'28 giờ', instructor:'Nguyễn Đức Tài', price:'899.000đ',
    videos:[
      {title:'Lean Startup là gì?', yt:'fEvKo90qBns', dur:'15:00'},
      {title:'Business Model Canvas', yt:'IP0cUBWTgpY', dur:'20:00'},
      {title:'Market Research & Validation', yt:'0LD5H2hhTb4', dur:'22:00'},
      {title:'MVP – Minimum Viable Product', yt:'MoBy59fE6HE', dur:'18:00'},
      {title:'Pitch Deck cho nhà đầu tư', yt:'SB16xgtFmco', dur:'25:00'},
    ],
    syllabus:[
      {title:'Tư duy khởi nghiệp', lessons:4, free:true},
      {title:'Tìm & validate ý tưởng', lessons:6, free:true},
      {title:'Business Model Canvas', lessons:5, free:false},
      {title:'Xây dựng MVP', lessons:6, free:false},
      {title:'Growth Hacking', lessons:6, free:false},
      {title:'Tài chính startup', lessons:5, free:false},
      {title:'Gọi vốn đầu tư', lessons:5, free:false},
      {title:'Scaling up', lessons:3, free:false},
    ],
    quiz:[
      {q:'MVP là gì?', opts:['Most Valuable Player','Minimum Viable Product','Maximum Value Proposition','Market Validation Process'], ans:1, explain:'MVP = Minimum Viable Product – sản phẩm tối giản để kiểm nghiệm giả thuyết.'},
      {q:'Lean Startup tập trung vào gì?', opts:['Chi tiêu nhiều','Build-Measure-Learn nhanh','Hoàn thiện sản phẩm trước','Tuyển nhân sự nhiều'], ans:1, explain:'Lean Startup dùng vòng lặp Build-Measure-Learn để học nhanh và thích nghi.'},
      {q:'Product-Market Fit nghĩa là gì?', opts:['Sản phẩm đẹp','Sản phẩm giải quyết đúng nhu cầu thị trường','Sản phẩm rẻ nhất','Sản phẩm nhiều tính năng'], ans:1, explain:'PMF: sản phẩm đáp ứng đúng nhu cầu thực sự của thị trường mục tiêu.'},
    ],
    reviews:[
      {avatar:'💼', name:'Tuấn M', star:5, text:'Startup của mình gọi được vốn seed round nhờ khoá học!'},
      {avatar:'👩‍💼', name:'Nhi T', star:4, text:'Nhiều kiến thức thực tế từ người đã từng khởi nghiệp.'},
    ],
    overview:'Khoá học từ ý tưởng đến startup thực chiến. Áp dụng Lean Startup, xây dựng MVP, kiểm nghiệm thị trường và gọi vốn thành công.'
  },
  {
    emoji:'📲', color:'#4cc9f0', tag:'Kinh doanh', name:'Social Media Marketing',
    desc:'TikTok, Instagram, YouTube – xây dựng thương hiệu trên mạng xã hội.',
    lessons:38, progress:0, level:'Cơ bản', rating:4.8, students:22100,
    duration:'25 giờ', instructor:'Trần Bích Ngọc', price:'599.000đ',
    videos:[
      {title:'Social Media Strategy 2025', yt:'wOdGpkMEOFk', dur:'20:00'},
      {title:'TikTok content strategy', yt:'1c-pzVfFQyY', dur:'22:00'},
      {title:'Instagram Reels & Stories', yt:'E2pFKrGEaE8', dur:'18:00'},
      {title:'YouTube SEO & Growth', yt:'4E7N7W1lUkU', dur:'25:00'},
      {title:'Xây dựng Personal Brand', yt:'VkwDzLLnFXc', dur:'20:00'},
    ],
    syllabus:[
      {title:'Social Media Overview', lessons:4, free:true},
      {title:'TikTok Marketing', lessons:6, free:true},
      {title:'Instagram & Facebook', lessons:6, free:false},
      {title:'YouTube Growth', lessons:6, free:false},
      {title:'Content Creation', lessons:6, free:false},
      {title:'Community Management', lessons:5, free:false},
      {title:'Influencer Marketing', lessons:3, free:false},
      {title:'Analytics & Báo cáo', lessons:2, free:false},
    ],
    quiz:[
      {q:'Thuật toán TikTok ưu tiên điều gì?', opts:['Tài khoản nhiều follower','Watch time & tỷ lệ tương tác','Số lượng post','Thời điểm đăng'], ans:1, explain:'TikTok ưu tiên watch time và tỷ lệ tương tác (like, comment, share).'},
      {q:'Hook trong content là gì?', opts:['Phần kết thúc video','3-5 giây đầu thu hút sự chú ý','Hashtag','Thumbnail'], ans:1, explain:'Hook là 3-5 giây đầu, quyết định người xem có tiếp tục hay không.'},
      {q:'CTR trên YouTube đo lường gì?', opts:['Số view','Tỷ lệ click vào thumbnail','Thời gian xem','Số subscriber'], ans:1, explain:'CTR YouTube = % người xem thumbnail và click vào video.'},
    ],
    reviews:[
      {avatar:'📱', name:'Linh N', star:5, text:'Kênh TikTok từ 0 lên 50k followers sau 3 tháng!'},
      {avatar:'🎬', name:'Hưng T', star:5, text:'Học được cách làm content viral rất thực tế.'},
    ],
    overview:'Khoá học Social Media Marketing toàn diện. Xây dựng thương hiệu trên TikTok, Instagram, YouTube và tạo content viral.'
  },

  // ── NGOẠI NGỮ ──
  {
    emoji:'🇬🇧', color:'#3a86ff', tag:'Ngoại ngữ', name:'IELTS từ 0 đến 7.0+',
    desc:'Lộ trình học IELTS có hệ thống – Listening, Reading, Writing, Speaking.',
    lessons:80, progress:0, level:'Trung cấp', rating:4.9, students:31200,
    duration:'60 giờ', instructor:'Cô Phương Anh (IELTS 8.5)', price:'1.199.000đ',
    videos:[
      {title:'IELTS Overview & Band score', yt:'nBYoaZsHH5k', dur:'15:00'},
      {title:'Listening – Cách làm Map/Diagram', yt:'MiEjGAnxXi8', dur:'22:00'},
      {title:'Reading – Skimming & Scanning', yt:'6oN9ZKG2vW4', dur:'20:00'},
      {title:'Writing Task 1 – Line graph', yt:'JJXKWp2wUBM', dur:'25:00'},
      {title:'Speaking Part 2 – IDEA structure', yt:'6YEfzm5CLHY', dur:'18:00'},
    ],
    syllabus:[
      {title:'Tổng quan IELTS & Band descriptors', lessons:6, free:true},
      {title:'Listening – 4 sections', lessons:12, free:true},
      {title:'Reading – Academic & GT', lessons:14, free:false},
      {title:'Writing Task 1', lessons:12, free:false},
      {title:'Writing Task 2 – Essays', lessons:14, free:false},
      {title:'Speaking Part 1, 2, 3', lessons:12, free:false},
      {title:'Vocabulary theo chủ đề', lessons:6, free:false},
      {title:'Full Mock Tests', lessons:4, free:false},
    ],
    quiz:[
      {q:'IELTS Academic khác GT ở điểm nào?', opts:['Không có','GT Reading dễ hơn, Writing Task 1 là letter','Academic dễ hơn','Giống nhau hoàn toàn'], ans:1, explain:'IELTS GT có Reading đơn giản hơn và Writing Task 1 yêu cầu viết thư.'},
      {q:'Band 7.0 IELTS được gọi là gì?', opts:['Basic User','Competent User','Good User','Expert User'], ans:2, explain:'Band 7 = Good User – giao tiếp tốt, có lỗi nhỏ trong từ vựng/ngữ pháp.'},
      {q:'Writing Task 2 cần tối thiểu bao nhiêu từ?', opts:['150','200','250','300'], ans:2, explain:'IELTS Writing Task 2 yêu cầu tối thiểu 250 từ.'},
    ],
    reviews:[
      {avatar:'🎓', name:'Hà P', star:5, text:'Từ 5.5 lên 7.5 sau 6 tháng luyện theo khoá học này!'},
      {avatar:'👩‍🎓', name:'Trang N', star:5, text:'Cô Phương Anh giải thích Writing rất chi tiết và dễ hiểu.'},
    ],
    overview:'Khoá học IELTS có hệ thống từ Band 4.5 đến 7.0+. Chiến lược từng kỹ năng, bài tập thực hành và mock tests đầy đủ.'
  },
  {
    emoji:'🇺🇸', color:'#ef476f', tag:'Ngoại ngữ', name:'Tiếng Anh giao tiếp thực chiến',
    desc:'Tự tin nói tiếng Anh trong công việc, du lịch và cuộc sống hàng ngày.',
    lessons:60, progress:0, level:'Cơ bản', rating:4.8, students:45600,
    duration:'45 giờ', instructor:'Thầy Mark & Cô Lan', price:'699.000đ',
    videos:[
      {title:'Pronunciation – Âm IPA cơ bản', yt:'dfoRdKuPF9I', dur:'20:00'},
      {title:'Small talk – Nói chuyện tự nhiên', yt:'3xGdg6m2GaA', dur:'18:00'},
      {title:'Business English – Email & Meeting', yt:'bBqVFNIMBaA', dur:'22:00'},
      {title:'Phrasal verbs thông dụng nhất', yt:'NerLn6wAco0', dur:'25:00'},
      {title:'American vs British English', yt:'ybN8SJFjUNI', dur:'15:00'},
    ],
    syllabus:[
      {title:'Pronunciation & IPA', lessons:8, free:true},
      {title:'Daily conversation', lessons:10, free:true},
      {title:'Business English', lessons:10, free:false},
      {title:'Travel English', lessons:8, free:false},
      {title:'Academic English', lessons:8, free:false},
      {title:'Idioms & Phrasal verbs', lessons:8, free:false},
      {title:'Listening – Movies & Podcasts', lessons:6, free:false},
      {title:'Speaking practice', lessons:2, free:false},
    ],
    quiz:[
      {q:'"Look forward to" đi với dạng gì?', opts:['To + infinitive','V-ing','Bare infinitive','Past participle'], ans:1, explain:'"to" trong "look forward to" là giới từ nên đi với V-ing.'},
      {q:'Câu nào đúng ngữ pháp?', opts:['I am agree','I agree','I am agreed','I agreeing'], ans:1, explain:'"Agree" là stative verb, không dùng thể tiếp diễn.'},
      {q:'"Could you do me a favor?" là loại câu gì?', opts:['Command','Polite request','Complaint','Offer'], ans:1, explain:'"Could you..." là cách đưa ra yêu cầu lịch sự trong tiếng Anh.'},
    ],
    reviews:[
      {avatar:'🗣️', name:'Bình T', star:5, text:'Sau 3 tháng học, mình tự tin phỏng vấn bằng tiếng Anh!'},
      {avatar:'✈️', name:'Hoa L', star:5, text:'Du lịch một mình ở nước ngoài mà không còn sợ nữa.'},
    ],
    overview:'Khoá học tiếng Anh giao tiếp thực chiến. Từ phát âm, daily conversation đến Business English – tự tin trong mọi tình huống.'
  },
  {
    emoji:'🇯🇵', color:'#e63946', tag:'Ngoại ngữ', name:'Tiếng Nhật N5 → N3',
    desc:'Học tiếng Nhật từ Hiragana đến N3 – đọc, viết, nghe, nói đều thành thạo.',
    lessons:90, progress:0, level:'Cơ bản', rating:4.7, students:16800,
    duration:'70 giờ', instructor:'Thầy Yamada & Cô Hồng', price:'999.000đ',
    videos:[
      {title:'Hiragana & Katakana đầy đủ', yt:'6p9Il_j0zjc', dur:'30:00'},
      {title:'Kanji N5 – 80 chữ cơ bản', yt:'7lgLEnHBj4c', dur:'25:00'},
      {title:'Ngữ pháp N5 – Cấu trúc cơ bản', yt:'GSnpGFGPj04', dur:'28:00'},
      {title:'Hội thoại hàng ngày N5', yt:'lHllIIxKQEQ', dur:'22:00'},
      {title:'Luyện nghe JLPT N4', yt:'kk1h5OuLWKc', dur:'20:00'},
    ],
    syllabus:[
      {title:'Bảng chữ cái Hiragana & Katakana', lessons:10, free:true},
      {title:'Kanji N5 (80 chữ)', lessons:12, free:true},
      {title:'Ngữ pháp N5', lessons:14, free:false},
      {title:'Từ vựng & Hội thoại N5', lessons:12, free:false},
      {title:'Kanji N4 (170 chữ)', lessons:14, free:false},
      {title:'Ngữ pháp N4', lessons:12, free:false},
      {title:'Kanji & Ngữ pháp N3', lessons:10, free:false},
      {title:'Mock Tests JLPT', lessons:6, free:false},
    ],
    quiz:[
      {q:'Hiragana "あ" đọc là gì?', opts:['i','u','a','e'], ans:2, explain:'"あ" đọc là "a" – âm đầu tiên trong bảng Hiragana.'},
      {q:'"ありがとう" nghĩa là gì?', opts:['Xin chào','Cảm ơn','Xin lỗi','Tạm biệt'], ans:1, explain:'"Arigatou" nghĩa là Cảm ơn trong tiếng Nhật.'},
      {q:'Trợ từ "は" (wa) có chức năng gì?', opts:['Tân ngữ','Chủ ngữ/Topic marker','Địa điểm','Thời gian'], ans:1, explain:'"は" là topic marker – đánh dấu chủ đề của câu.'},
    ],
    reviews:[
      {avatar:'🗾', name:'Hùng P', star:5, text:'Pass được N3 sau 1 năm học theo khoá này!'},
      {avatar:'✈️', name:'Yến N', star:5, text:'Thầy Yamada giải thích ngữ pháp rất dễ hiểu với người Việt.'},
    ],
    overview:'Khoá học tiếng Nhật từ con số 0 đến N3 JLPT. Học chữ, ngữ pháp và hội thoại khoa học – phù hợp đi làm hoặc du học Nhật.'
  },
  {
    emoji:'🇰🇷', color:'#ee4b6a', tag:'Ngoại ngữ', name:'Tiếng Hàn TOPIK I & II',
    desc:'Từ Hangul đến TOPIK II – tiếng Hàn cho K-drama fans và người đi làm tại Hàn.',
    lessons:75, progress:0, level:'Cơ bản', rating:4.8, students:28400,
    duration:'55 giờ', instructor:'Cô Kim Yuna & Thầy Hoàng', price:'899.000đ',
    videos:[
      {title:'Học Hangul trong 1 ngày', yt:'85qJXvyFRUs', dur:'45:00'},
      {title:'Cách đọc Batchim (받침)', yt:'T_5NzIiVBpg', dur:'20:00'},
      {title:'100 câu giao tiếp cơ bản', yt:'X6wPjgF3qBY', dur:'30:00'},
      {title:'Ngữ pháp TOPIK I', yt:'jMl_naTcxSc', dur:'25:00'},
      {title:'TOPIK II Writing strategies', yt:'KA8tVdEU2Fw', dur:'22:00'},
    ],
    syllabus:[
      {title:'Hangul – bảng chữ cái', lessons:8, free:true},
      {title:'Phát âm & Batchim', lessons:8, free:true},
      {title:'Từ vựng & Hội thoại cơ bản', lessons:12, free:false},
      {title:'Ngữ pháp TOPIK Level 1', lessons:12, free:false},
      {title:'Ngữ pháp TOPIK Level 2', lessons:12, free:false},
      {title:'Reading & Listening TOPIK I', lessons:10, free:false},
      {title:'TOPIK II – Intermediate', lessons:9, free:false},
      {title:'Mock Tests TOPIK', lessons:4, free:false},
    ],
    quiz:[
      {q:'"안녕하세요" nghĩa là gì?', opts:['Cảm ơn','Xin chào (lịch sự)','Tạm biệt','Xin lỗi'], ans:1, explain:'"Annyeonghaseyo" là cách chào lịch sự trong tiếng Hàn.'},
      {q:'Trợ từ nào đánh dấu chủ ngữ trong tiếng Hàn?', opts:['을/를','에서','이/가','에게'], ans:2, explain:'"이/가" là subject marker trong tiếng Hàn.'},
      {q:'TOPIK gồm mấy level?', opts:['4','5','6','8'], ans:2, explain:'TOPIK gồm 6 level: TOPIK I (1-2) và TOPIK II (3-4-5-6).'},
    ],
    reviews:[
      {avatar:'🎵', name:'Lan K', star:5, text:'Xem K-drama không cần phụ đề sau 6 tháng học!'},
      {avatar:'💼', name:'Tú N', star:5, text:'Pass TOPIK II Level 4 nhờ khoá học này.'},
    ],
    overview:'Khoá học tiếng Hàn từ Hangul đến TOPIK II. Ngữ pháp có hệ thống, hội thoại thực tế và chiến lược thi TOPIK hiệu quả.'
  },
];

const features = [
  {icon:'🎯', bg:'rgba(108,99,255,0.12)', name:'Lộ trình cá nhân hoá', text:'AI phân tích điểm mạnh yếu của bạn và đề xuất lộ trình học tối ưu nhất.'},
  {icon:'🎥', bg:'rgba(255,107,157,0.12)', name:'Video chất lượng cao', text:'Hàng nghìn video bài giảng HD với phụ đề tiếng Việt và tốc độ tuỳ chỉnh.'},
  {icon:'💬', bg:'rgba(0,229,176,0.12)', name:'Cộng đồng sôi động', text:'Trao đổi với giảng viên và hàng triệu học viên khác trong diễn đàn 24/7.'},
  {icon:'🏆', bg:'rgba(255,200,83,0.12)', name:'Chứng chỉ có giá trị', text:'Nhận chứng chỉ được công nhận bởi hơn 500 doanh nghiệp hàng đầu.'},
  {icon:'📱', bg:'rgba(108,99,255,0.12)', name:'Học mọi lúc mọi nơi', text:'Ứng dụng di động cho phép học offline, tải bài giảng về để xem sau.'},
  {icon:'⚡', bg:'rgba(255,107,157,0.12)', name:'Cập nhật liên tục', text:'Nội dung được cập nhật hàng tuần theo xu hướng công nghệ mới nhất.'},
];
