export const serialize = (obj: any) =>
  JSON.parse(JSON.stringify(obj, (key, value) =>
    typeof value === "bigint" ? value.toString() :
    value instanceof Date ? value.toISOString() :
    value
  ));
