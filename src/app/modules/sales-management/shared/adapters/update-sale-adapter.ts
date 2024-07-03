import * as moment from 'moment';

/**
 * Adapter function for updating or transforming sale data.
 * @param params - Parameters containing sale data.
 * @returns Updated or transformed sale data.
 */
export const updateSaleAdapter = (params: any): any => {
  return {
    ...params, // Copy properties from params
    saleName: params.saleProposal.saleName, // Copy saleName from saleProposal to the top level
    saleProposal: {
      ...params.saleProposal, // Copy properties from params.saleProposal
      customer: params.saleProposal.customer.id, // Extract id from customer in saleProposal
      bidDate:
        params.saleProposal.bidDate !== null
          ? moment(new Date(params.saleProposal.bidDate)).format('yyyy-MM-DD')
          : null,
      // Convert bidDate to formatted string if it exists, otherwise set it to null
    },
  };
};
