export const responseMiddleware = (req, res, next) => {
  // 성공[GET(조회),POST(생성)]
  res.success = (
    data = null,
    message = "요청이 성공적으로 처리되었습니다.",
    statusCode = 200
  ) => {
    const response = {
      success: true,
      message,
    };

    if (data != null) response.data = data;

    return res.status(statusCode).json(response);
  };
  next();
};
