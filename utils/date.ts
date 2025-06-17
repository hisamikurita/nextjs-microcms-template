import dayjs from "@/libs/dayjs";

export const formatDate = (date: Date) => {
  return dayjs(date).format("YYYY年MM月DD日");
};
