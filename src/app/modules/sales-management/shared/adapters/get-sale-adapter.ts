/**
 * Adapter function for transforming sale data.
 * @param params - Parameters containing sale data.
 * @returns Adapted sale data.
 */
export const getSaleAdapter = (params: any): any => {
  return {
    ...params.sale, // Copy properties from params.sale
    saleProposal: {
      ...params.sale.saleProposal, // Copy properties from params.sale.saleProposal
      saleName: params.sale.saleName, // Copy saleName from params.sale to saleProposal
      bidDate: params.sale.saleProposal.bidDate ? new Date(params.sale.saleProposal.bidDate) : null,
      // Convert bidDate to Date object if it exists, otherwise set it to null
    },
    saleAccepted: {
      ...params.sale?.saleAccepted, // Copy properties from params.sale?.saleAccepted if it exists
    },
  };
};
