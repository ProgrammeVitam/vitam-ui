package fr.gouv.vitamui.collect.server.service.converters;

import fr.gouv.vitamui.collect.common.dto.CollectBatchDto;
import fr.gouv.vitamui.collect.common.dto.CollectTransactionDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.BatchDto;
import fr.gouv.vitamui.commons.vitam.collect.openapiclient.domain.TransactionDto;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

public class TransactionConverterTest {

    @Test
    void convertTransactionDtotoVitamUiDto() {
        TransactionDto transactionDto = buildTransactionDto();
        CollectTransactionDto collectTransactionDto = TransactionConverter.toVitamUiDto(transactionDto);
        assertNotNull(collectTransactionDto);
        assertEquals(transactionDto.getHashId(), collectTransactionDto.getId());
        assertEquals(transactionDto.getStatus(), collectTransactionDto.getStatus());
        assertEquals(transactionDto.getName(), collectTransactionDto.getName());
        assertEquals(transactionDto.getProjectId(), collectTransactionDto.getProjectId());
        assertEquals(transactionDto.getPurged(), collectTransactionDto.getPurged());
    }

    @Test
    void convertTransactionDtotoVitamDto() {
        CollectTransactionDto collectTransactionDto = buildCollectTransactionDto();
        TransactionDto transactionDto = TransactionConverter.toVitamDto(collectTransactionDto);
        assertNotNull(transactionDto);
        assertEquals(collectTransactionDto.getId(), transactionDto.getHashId());
        assertEquals(collectTransactionDto.getStatus(), transactionDto.getStatus());
        assertEquals(collectTransactionDto.getName(), transactionDto.getName());
    }

    @Test
    void convertListTransactionDtotoVitamUiDtos() {
        TransactionDto transactionDto1 = buildTransactionDto();
        TransactionDto transactionDto2 = buildTransactionDto();
        List<TransactionDto> transactionDtos = List.of(transactionDto1, transactionDto2);
        List<CollectTransactionDto> collectTransactionDtos = TransactionConverter.toVitamuiDtos(transactionDtos);

        assertNotNull(collectTransactionDtos);
        assertEquals(collectTransactionDtos.size(), 2);
        assertEquals(collectTransactionDtos.get(0).getId(), transactionDto1.getHashId());
        assertEquals(collectTransactionDtos.get(0).getStatus(), transactionDto1.getStatus());
    }

    @Test
    void shouldConvertTheBatchesWithTheirStatus() {
        TransactionDto transactionDto = buildTransactionDto();
        transactionDto.setBatches(
            List.of(
                new BatchDto().batchId("batch1").batchStatus(BatchDto.BatchStatusEnum.PURGED).evTypeProc("INGEST"),
                new BatchDto().batchId("batch2")
            )
        );

        CollectTransactionDto collectTransactionDto = TransactionConverter.toVitamUiDto(transactionDto);

        assertEquals(
            List.of(new CollectBatchDto("batch1", "PURGED", "INGEST"), new CollectBatchDto("batch2", null, null)),
            collectTransactionDto.getBatches()
        );
    }

    private TransactionDto buildTransactionDto() {
        TransactionDto transactionDto = new TransactionDto();
        transactionDto.setArchivalAgencyIdentifier("archivalAgency");
        transactionDto.setArchivalAgreement("archivalAgreement");
        transactionDto.setComment("comment");
        transactionDto.setArchiveProfile("archivalProfile");
        transactionDto.setHashId("aeeaaaaaagh23tjvabz5gal6qlt6iaaaaaaq");
        transactionDto.setMessageIdentifier("messageIdentifier");
        transactionDto.setOriginatingAgencyIdentifier("originatingAgencyIdentifier");
        transactionDto.setSubmissionAgencyIdentifier("submissionIdentifier");
        transactionDto.setTransferringAgencyIdentifier("TransferringAgencyIdentifier");
        transactionDto.setAcquisitionInformation("AcquisitionInformation");
        transactionDto.setLegalStatus("OPEN");
        transactionDto.setCreationDate("2022-10-24T16:40:59.821");
        transactionDto.setLastUpdate("2022-10-24T16:40:59.821");
        transactionDto.setProjectId("aeeaaaaaagh23tjvabz5gal6qlt6iaaaaabq");
        transactionDto.setPurged(false);
        return transactionDto;
    }

    private CollectTransactionDto buildCollectTransactionDto() {
        CollectTransactionDto collectTransactionDto = new CollectTransactionDto();
        collectTransactionDto.setArchivalAgencyIdentifier("archivalAgency");
        collectTransactionDto.setArchivalAgreement("archivalAgreement");
        collectTransactionDto.setComment("comment");
        collectTransactionDto.setArchiveProfile("archivalProfile");
        collectTransactionDto.setId("aeeaaaaaagh23tjvabz5gal6qlt6iaaaaaaq");
        collectTransactionDto.setMessageIdentifier("messageIdentifier");
        collectTransactionDto.setOriginatingAgencyIdentifier("originatingAgencyIdentifier");
        collectTransactionDto.setSubmissionAgencyIdentifier("submissionIdentifier");
        collectTransactionDto.setTransferringAgencyIdentifier("TransferringAgencyIdentifier");
        collectTransactionDto.setAcquisitionInformation("AcquisitionInformation");
        collectTransactionDto.setLegalStatus("OPEN");
        collectTransactionDto.setCreationDate("2022-10-24T16:40:59.821");
        collectTransactionDto.setLastUpdate("2022-10-24T16:40:59.821");
        collectTransactionDto.setProjectId("aeeaaaaaagh23tjvabz5gal6qlt6iaaaaabq");
        return collectTransactionDto;
    }
}
