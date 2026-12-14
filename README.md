# Photo App - Labs 1, 2 & Final Project

Ứng dụng Photo Sharing bằng Next.js và MongoDB/Mongoose. Phạm vi gồm User List, User Detail, User Photos, login/logout, đăng ký mật khẩu, comment ảnh và upload ảnh.


## API kế thừa từ Lab 1 và Lab 2

- `GET /test/info`
- `GET /user/list`
- `GET /user/:id`
- `GET /photosOfUser/:id`

## API của Final Project

- `POST /admin/login` - body `{ "login_name", "password" }`
- `POST /admin/logout`
- `POST /user` - đăng ký tài khoản
- `POST /commentsOfPhoto/:photo_id` - body `{ "comment" }`
- `POST /photos/new` - `multipart/form-data`, ảnh đặt ở trường `photo`; có thể thêm `caption`

Tất cả endpoint model data đều yêu cầu đăng nhập và trả `401` khi không có session. App hỗ trợ deep-link `/users`, `/users/:id`, `/photos/:userId` và `/photo/:photoId`.

MongoDB có collection `users`, `photos` (comments là subdocuments) và `schemaInfos`. Ảnh upload được lưu trong `public/uploads/`. Field `password` lưu scrypt hash kèm salt, không bao giờ trả về API.
