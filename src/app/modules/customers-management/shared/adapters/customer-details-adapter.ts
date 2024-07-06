/**
 * Adapter function for transforming the structure of a customer details response.
 * @param {*} res The original response object containing customer details.
 * @returns {*} Transformed response object with adapted structure for make it suitable to send to the endpoint.
 */
export function customerDetailsAdapter(res) {
  const customer = res.data.customer;
  return {
    ...res,
    data: {
      customer: {
        ...customer,
        officeName: customer?.customerDetails?.officeName,
        companyRepresentative: customer?.customerDetails?.companyRepresentative,
        FAX: customer?.customerDetails?.FAX,
        phoneNumber: customer?.customerDetails?.phoneNumber,
        address: {
          id: customer?.address?.id,
          zip_code: customer?.address?.zip_code,
          prefecture: customer?.address?.prefecture,
          town_building_number: customer?.address?.town_building_number,
          city: customer?.address?.city,
          landline_number: customer?.address?.landline_number,
          type: 1,
        },
        customerPaymentDetail: {
          id: customer?.customerPaymentDetail?.id,
          bankName: customer?.customerPaymentDetail?.bankName,
          branchName: customer?.customerPaymentDetail?.branchName,
          accountType: customer?.customerPaymentDetail?.accountType,
          accountNumber: customer?.customerPaymentDetail?.accountNumber,
        },
      },
    },
  };
}
