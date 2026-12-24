/*
 * Copyright French Prime minister Office/SGMAP/DINSIC/Vitam Program (2015-2022)
 *
 * contact.vitam@culture.gouv.fr
 *
 * This software is a computer program whose purpose is to implement a digital archiving back-office system managing
 * high volumetry securely and efficiently.
 *
 * This software is governed by the CeCILL 2.1 license under French law and abiding by the rules of distribution of free
 * software. You can use, modify and/ or redistribute the software under the terms of the CeCILL 2.1 license as
 * circulated by CEA, CNRS and INRIA at the following URL "https://cecill.info".
 *
 * As a counterpart to the access to the source code and rights to copy, modify and redistribute granted by the license,
 * users are provided only with a limited warranty and the software's author, the holder of the economic rights, and the
 * successive licensors have only limited liability.
 *
 * In this respect, the user's attention is drawn to the risks associated with loading, using, modifying and/or
 * developing or reproducing the software by the user in light of its specific status of free software, that may mean
 * that it is complicated to manipulate, and that also therefore means that it is reserved for developers and
 * experienced professionals having in-depth computer knowledge. Users are therefore encouraged to load and test the
 * software's suitability as regards their requirements in conditions enabling the security of their systems and/or data
 * to be ensured and, more generally, to use and operate it in the same conditions as regards security.
 *
 * The fact that you are presently reading this means that you have had knowledge of the CeCILL 2.1 license and that you
 * accept its terms.
 */
package fr.gouv.vitamui.commons.api.utils;

import com.fasterxml.jackson.databind.JsonNode;
import fr.gouv.vitam.common.database.builder.query.BooleanQuery;
import fr.gouv.vitam.common.database.builder.request.exception.InvalidCreateOperationException;
import fr.gouv.vitam.common.database.builder.request.multiple.SelectMultiQuery;
import fr.gouv.vitam.common.database.facet.model.FacetOrder;
import fr.gouv.vitam.common.exception.VitamClientException;
import fr.gouv.vitamui.commons.api.domain.DirectionDto;
import fr.gouv.vitamui.commons.api.dtos.CriteriaValue;
import fr.gouv.vitamui.commons.api.dtos.SearchCriteriaDto;
import fr.gouv.vitamui.commons.api.dtos.SearchCriteriaEltDto;
import fr.gouv.vitamui.commons.api.dtos.SearchCriteriaSort;
import fr.gouv.vitamui.commons.api.dtos.TermsFacet;
import org.apache.commons.lang3.StringUtils;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;

import static fr.gouv.vitam.common.database.builder.query.QueryHelper.and;
import static fr.gouv.vitamui.commons.api.utils.MetadataSearchCriteriaUtils.fillQueryFromMgtRulesCriteriaList;

@ExtendWith(SpringExtension.class)
public class MetadataSearchCriteriaUtilsTest {

    @AfterEach
    void resetNonSortableFields() {
        NonSortableFields.setNonSortableFields(Map.of());
    }

    @Test
    void testFillQueryFromCriteriaListWhenNullCriteriaList() throws InvalidCreateOperationException {
        //Given
        //When
        BooleanQuery query = and();
        fillQueryFromMgtRulesCriteriaList(query, null);

        //then
        Assertions.assertTrue(query.getQueries().isEmpty());
    }

    @Test
    void handleSimpleFieldCriteria() throws InvalidCreateOperationException {
        BooleanQuery queryToFill = and();
        SearchCriteriaEltDto searchCriteria = new SearchCriteriaEltDto()
            .setCriteria("ActivationDate")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.GT.name())
            .setValues(List.of(new CriteriaValue().setValue("2023-03-05T23:00:00.000Z")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.DATE.name());

        MetadataSearchCriteriaUtils.fillQueryFromCriteriaList(queryToFill, Collections.singletonList(searchCriteria));

        Assertions.assertEquals(
            "{\"$and\":[{\"$or\":[{\"$gt\":{\"ActivationDate\":\"2023-03-06\"}}]}]}",
            queryToFill.toString()
        );
    }

    @Test
    void handleSimpleDateFieldCriteria() throws InvalidCreateOperationException {
        BooleanQuery queryToFill = and();
        SearchCriteriaEltDto startSearchCriteria = new SearchCriteriaEltDto()
            .setCriteria("START_DATE")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.GTE.name())
            .setValues(List.of(new CriteriaValue().setValue("2023-03-05T23:00:00.000Z")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.DATE.name());
        SearchCriteriaEltDto endSearchCriteria = new SearchCriteriaEltDto()
            .setCriteria("END_DATE")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.GTE.name())
            .setValues(List.of(new CriteriaValue().setValue("2023-03-15T23:00:00.000Z")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.DATE.name());

        MetadataSearchCriteriaUtils.fillQueryFromCriteriaList(
            queryToFill,
            Arrays.asList(startSearchCriteria, endSearchCriteria)
        );

        Assertions.assertEquals(
            "{\"$and\":[{\"$or\":[{\"$gte\":{\"StartDate\":\"2023-03-06\"}}]},{\"$or\":[{\"$gte\":{\"EndDate\":\"2023-03-16\"}}]}]}",
            queryToFill.toString()
        );
    }

    @Test
    void handleValidationErrors() throws InvalidCreateOperationException {
        BooleanQuery queryToFill = and();
        SearchCriteriaEltDto searchCriteria1 = new SearchCriteriaEltDto()
            .setCriteria("ActivationDate")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.GT.name())
            .setValues(List.of(new CriteriaValue().setValue("2023-03-05T23:00:00.000Z")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.DATE.name());

        SearchCriteriaEltDto searchCriteria2 = new SearchCriteriaEltDto().setCriteria("ERRORS");

        MetadataSearchCriteriaUtils.fillQueryFromCriteriaList(queryToFill, List.of(searchCriteria1, searchCriteria2));

        Assertions.assertEquals(
            "{\"$and\":[{\"$or\":[{\"$gt\":{\"ActivationDate\":\"2023-03-06\"}}]},{\"$or\":[{\"$exists\":\"#errors\"},{\"$exists\":\"#ogInfo.#errors\"}]}]}",
            queryToFill.toString()
        );
    }

    @Test
    void handleSimpleFieldCriteria_with_DATE_and_EQ() throws InvalidCreateOperationException {
        BooleanQuery queryToFill = and();
        SearchCriteriaEltDto searchCriteria = new SearchCriteriaEltDto()
            .setCriteria("ontologyFieldDate")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.EQ.name())
            .setValues(List.of(new CriteriaValue().setValue("2023-03-05T23:00:00.000Z")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.DATE.name());

        // When
        MetadataSearchCriteriaUtils.handleSimpleFieldCriteria(queryToFill, searchCriteria);

        // Then
        Assertions.assertEquals(
            "{\"$and\":[" +
            "{\"$gte\":{\"ontologyFieldDate\":\"2023-03-05T23:00:00.000Z\"}}," +
            "{\"$lt\":{\"ontologyFieldDate\":\"2023-03-06T23:00:00.000Z\"}}" +
            "]}",
            queryToFill.toString()
        );
    }

    @Test
    void shouldMapQueryWithTermsFacets() throws VitamClientException {
        SearchCriteriaEltDto searchCriteria = new SearchCriteriaEltDto()
            .setCriteria("Title")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.EQ.name())
            .setValues(List.of(new CriteriaValue().setValue("Some title")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.STRING.name());

        TermsFacet termsFacet = new TermsFacet("some_facet", "some_field", 10, FacetOrder.ASC);

        SearchCriteriaDto searchQuery = new SearchCriteriaDto();
        searchQuery.setCriteriaList(List.of(searchCriteria));
        searchQuery.setFacets(List.of(termsFacet));

        // When
        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(searchQuery);
        JsonNode facetNode = selectMultiQuery.getFinalSelect().get("$facets");
        // Then
        Assertions.assertEquals(
            "[{\"$name\":\"some_facet\",\"$terms\":{\"$field\":\"some_field\",\"$size\":10,\"$order\":\"ASC\"}}]",
            facetNode.toString()
        );
    }

    @Test
    void shouldNotComputeFacetsWhenNoneRequested() throws Exception {
        SearchCriteriaDto searchQuery = searchQueryWithTitleCriteria();
        searchQuery.setComputeMgtRulesFacets(true);

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createDslQueryWithFacets(searchQuery);

        JsonNode facetNode = selectMultiQuery.getFinalSelect().get("$facets");
        Assertions.assertTrue(facetNode == null || facetNode.isEmpty());
    }

    @Test
    void shouldComputeOnlyRequestedFacets() throws Exception {
        SearchCriteriaDto searchQuery = searchQueryWithTitleCriteria();
        searchQuery.setFacets(List.of(new TermsFacet("COUNT_BY_NODE", "#allunitups", 1000, FacetOrder.ASC)));

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createDslQueryWithFacets(searchQuery);

        Assertions.assertEquals(
            "[{\"$name\":\"COUNT_BY_NODE\",\"$terms\":{\"$field\":\"#allunitups\",\"$size\":1000,\"$order\":\"ASC\"}}]",
            selectMultiQuery.getFinalSelect().get("$facets").toString()
        );
    }

    @Test
    void shouldIgnoreDuplicateFacetNames() throws Exception {
        SearchCriteriaDto searchQuery = searchQueryWithTitleCriteria();
        searchQuery.setFacets(
            List.of(
                new TermsFacet("COUNT_BY_NODE", "#allunitups", 1000, FacetOrder.ASC),
                new TermsFacet("COUNT_BY_NODE", "#allunitups", 1000, FacetOrder.ASC)
            )
        );

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createDslQueryWithFacets(searchQuery);

        Assertions.assertEquals(1, selectMultiQuery.getFinalSelect().get("$facets").size());
    }

    private SearchCriteriaDto searchQueryWithTitleCriteria() {
        SearchCriteriaEltDto criteria = new SearchCriteriaEltDto()
            .setCriteria("Title")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.EQ.name())
            .setValues(List.of(new CriteriaValue().setValue("Some title")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.STRING.name());
        SearchCriteriaDto searchQuery = new SearchCriteriaDto();
        searchQuery.setCriteriaList(List.of(criteria));
        return searchQuery;
    }

    private SearchCriteriaDto searchQuerySortedBy(final String sortField) {
        SearchCriteriaEltDto criteria = new SearchCriteriaEltDto()
            .setCriteria("Title")
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.EQ.name())
            .setValues(List.of(new CriteriaValue().setValue("Some title")))
            .setDataType(ArchiveSearchConsts.CriteriaDataType.STRING.name());

        SearchCriteriaSort sort = new SearchCriteriaSort();
        sort.setCriteria(sortField);

        SearchCriteriaDto searchQuery = new SearchCriteriaDto();
        searchQuery.setCriteriaList(List.of(criteria));
        searchQuery.setSortingCriteria(sort);
        return searchQuery;
    }

    @Test
    void shouldRemoveOrderByWhenSortFieldIsBlocklisted() throws VitamClientException {
        NonSortableFields.setNonSortableFields(Map.of(NonSortableFields.UNIT_COLLECTION, List.of("Title")));

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(
            searchQuerySortedBy("Title")
        );

        JsonNode filter = selectMultiQuery.getFinalSelect().get("$filter");
        Assertions.assertFalse(filter.has("$orderby"));
    }

    @Test
    void shouldKeepOrderByWhenSortFieldIsNotBlocklisted() throws VitamClientException {
        NonSortableFields.setNonSortableFields(Map.of(NonSortableFields.UNIT_COLLECTION, List.of("Title")));

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(
            searchQuerySortedBy("StartDate")
        );

        JsonNode orderBy = selectMultiQuery.getFinalSelect().get("$filter").get("$orderby");
        Assertions.assertNotNull(orderBy);
        Assertions.assertTrue(orderBy.has("StartDate"));
    }

    @Test
    void shouldEvaluateEachBlocklistedFieldIndependentlyWhenMultipleFieldsAreBlocklisted() throws VitamClientException {
        NonSortableFields.setNonSortableFields(
            Map.of(NonSortableFields.UNIT_COLLECTION, List.of("Title", "Description"))
        );

        Assertions.assertFalse(
            MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(searchQuerySortedBy("Title"))
                .getFinalSelect()
                .get("$filter")
                .has("$orderby")
        );
        Assertions.assertFalse(
            MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(searchQuerySortedBy("Description"))
                .getFinalSelect()
                .get("$filter")
                .has("$orderby")
        );

        JsonNode orderBy = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(searchQuerySortedBy("StartDate"))
            .getFinalSelect()
            .get("$filter")
            .get("$orderby");
        Assertions.assertNotNull(orderBy);
        Assertions.assertTrue(orderBy.has("StartDate"));
    }

    @Test
    void getBasicQuery_shouldRemoveOrderByWhenSortFieldIsBlocklisted() throws VitamClientException {
        NonSortableFields.setNonSortableFields(Map.of(NonSortableFields.UNIT_COLLECTION, List.of("Title")));

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.getBasicQuery(searchQuerySortedBy("Title"));

        JsonNode filter = selectMultiQuery.getFinalSelect().get("$filter");
        Assertions.assertFalse(filter.has("$orderby"));
    }

    @Test
    void getBasicQuery_shouldKeepOrderByWhenSortFieldIsNotBlocklisted() throws VitamClientException {
        NonSortableFields.setNonSortableFields(Map.of(NonSortableFields.UNIT_COLLECTION, List.of("Title")));

        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.getBasicQuery(searchQuerySortedBy("StartDate"));

        JsonNode orderBy = selectMultiQuery.getFinalSelect().get("$filter").get("$orderby");
        Assertions.assertNotNull(orderBy);
        Assertions.assertTrue(orderBy.has("StartDate"));
    }

    private SearchCriteriaDto searchQuerySortedBy(final String sortField, final DirectionDto direction) {
        SearchCriteriaDto searchQuery = searchQuerySortedBy(sortField);
        searchQuery.getSortingCriteria().setSorting(direction);
        return searchQuery;
    }

    private static List<String> orderByFields(final JsonNode orderBy) {
        List<String> fields = new ArrayList<>();
        orderBy.fieldNames().forEachRemaining(fields::add);
        return fields;
    }

    @ParameterizedTest
    @CsvSource({ "ASC, 1", "DESC, -1" })
    void shouldSortOnUnitTypeThenObjectWhenSortingOnArchiveUnitTypes(final DirectionDto direction, final int way)
        throws VitamClientException {
        JsonNode orderBy = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(
            searchQuerySortedBy("ALL_ARCHIVE_UNIT_TYPES", direction)
        )
            .getFinalSelect()
            .get("$filter")
            .get("$orderby");

        Assertions.assertEquals(List.of("#unitType", "#object"), orderByFields(orderBy));
        Assertions.assertEquals(way, orderBy.get("#unitType").asInt());
        Assertions.assertEquals(way, orderBy.get("#object").asInt());
    }

    @ParameterizedTest
    @CsvSource({ "ASC, 1", "DESC, -1" })
    void getBasicQuery_shouldSortOnUnitTypeThenObjectWhenSortingOnArchiveUnitTypes(
        final DirectionDto direction,
        final int way
    ) throws VitamClientException {
        JsonNode orderBy = MetadataSearchCriteriaUtils.getBasicQuery(
            searchQuerySortedBy("ALL_ARCHIVE_UNIT_TYPES", direction)
        )
            .getFinalSelect()
            .get("$filter")
            .get("$orderby");

        Assertions.assertEquals(List.of("#unitType", "#object"), orderByFields(orderBy));
        Assertions.assertEquals(way, orderBy.get("#unitType").asInt());
        Assertions.assertEquals(way, orderBy.get("#object").asInt());
    }

    @Test
    void shouldSortOnRawFieldWhenSortKeyIsNotMapped() throws VitamClientException {
        JsonNode orderBy = MetadataSearchCriteriaUtils.mapRequestToSelectMultiQuery(
            searchQuerySortedBy("#unitType", DirectionDto.DESC)
        )
            .getFinalSelect()
            .get("$filter")
            .get("$orderby");

        Assertions.assertEquals(List.of("#unitType"), orderByFields(orderBy));
    }

    @Test
    void shouldFilterOnMissingUnitUpsWithOnlyOrphansNode() throws Exception {
        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(orphansCriteria())
        );

        Assertions.assertTrue(selectMultiQuery.getRoots().isEmpty());
        Assertions.assertTrue(
            selectMultiQuery.getFinalSelect().get("$query").toString().contains("{\"$missing\":\"#unitups\"}")
        );
    }

    @Test
    void shouldUseRootsAndDepthLimitWithOnlyNode() throws Exception {
        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(nodeCriteria("node1"))
        );

        Assertions.assertEquals(Set.of("node1"), selectMultiQuery.getRoots());
    }

    @Test
    void shouldCombineNodeAndOrphansNodeWithOr() throws Exception {
        SelectMultiQuery selectMultiQuery = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(nodeCriteria("node1"), orphansCriteria())
        );

        // Roots/depthLimit must not be used: they would AND-restrict the whole request to the
        // selected subtree, which would make the orphans criteria unsatisfiable.
        Assertions.assertTrue(selectMultiQuery.getRoots().isEmpty());

        String queryString = selectMultiQuery.getFinalSelect().get("$query").toString();
        Assertions.assertTrue(
            queryString.contains("{\"$or\":[{\"$in\":{\"#allunitups\":[\"node1\"]}},{\"$missing\":\"#unitups\"}]}"),
            queryString
        );
        Assertions.assertEquals(1, StringUtils.countMatches(queryString, "$missing"), queryString);
    }

    @Test
    void shouldCombineOrphansNodeAndVirtualPositionUnderRealParentWithOr() throws Exception {
        // "Sans rattachement" combined with a virtual position bound to a real parent, with no plain
        // real node checked: both must stay OR-combined, not ANDed (which would be unsatisfiable).
        String queryString = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(orphansCriteria(), virtualCriteria(virtualValue("/A", "parent-1")))
        )
            .getFinalSelect()
            .get("$query")
            .toString();

        Assertions.assertTrue(
            queryString.contains(
                "{\"$or\":[" +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/A\"}},{\"$in\":{\"#allunitups\":[\"parent-1\"]}}]}," +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/A\"}},{\"$missing\":\"#unitups\"}]}" +
                "]}"
            ),
            queryString
        );
        Assertions.assertEquals(1, StringUtils.countMatches(queryString, "$missing"), queryString);
    }

    @Test
    void shouldKeepOrphansNodeAndRealNodeAsAlternativeParentsOfVirtualPosition() throws Exception {
        // "Sans rattachement" + a real node + a virtual position bound to a *different* real parent:
        // orphan units and units under node-1 matching the virtual path must still be returned, as
        // alternative parents of the virtual position — exactly as for a real node alone (see
        // shouldKeepCheckedRealNodesAsAlternativeParentsOfVirtualPositions) — not excluded by an
        // implicit AND with a separate, global node/orphans filter.
        String queryString = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(nodeCriteria("node-1"), orphansCriteria(), virtualCriteria(virtualValue("/A", "parent-2")))
        )
            .getFinalSelect()
            .get("$query")
            .toString();

        Assertions.assertTrue(
            queryString.contains(
                "{\"$or\":[" +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/A\"}},{\"$in\":{\"#allunitups\":[\"parent-2\"]}}]}," +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/A\"}}," +
                "{\"$or\":[{\"$in\":{\"#allunitups\":[\"node-1\"]}},{\"$missing\":\"#unitups\"}]}]}" +
                "]}"
            ),
            queryString
        );
        Assertions.assertEquals(1, StringUtils.countMatches(queryString, "$missing"), queryString);
    }

    @Test
    void mergeValidComputedInheritenceCriteriaWithMgtRulesCriteria_shouldNotFailOnImmutableValuesList() {
        // Given: an existing origin criterion with an immutable values list, as built by facet computations
        // (e.g. List.of(ORIGIN_HAS_NO_ONE)).
        SearchCriteriaEltDto originCriteria = new SearchCriteriaEltDto()
            .setCriteria(ArchiveSearchConsts.RULE_ORIGIN_CRITERIA)
            .setCategory(ArchiveSearchConsts.CriteriaCategory.APPRAISAL_RULE)
            .setOperator(ArchiveSearchConsts.CriteriaOperators.EQ.name())
            .setValues(
                List.of(new CriteriaValue().setValue(ArchiveSearchConsts.RuleOriginValues.ORIGIN_HAS_NO_ONE.name()))
            )
            .setDataType(ArchiveSearchConsts.CriteriaDataType.STRING.name());
        List<SearchCriteriaEltDto> criteriaList = new ArrayList<>(List.of(originCriteria));

        // When / Then: used to throw UnsupportedOperationException when adding to the immutable values list.
        Assertions.assertDoesNotThrow(
            () ->
                MetadataSearchCriteriaUtils.mergeValidComputedInheritenceCriteriaWithMgtRulesCriteria(
                    criteriaList,
                    ArchiveSearchConsts.CriteriaCategory.APPRAISAL_RULE
                )
        );
        Assertions.assertEquals(2, originCriteria.getValues().size());
    }

    @Test
    void shouldOrVirtualPositionsEachBoundToItsOwnParentWithoutRoots() throws Exception {
        JsonNode dsl = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(virtualCriteria(virtualValue("/A", "ORPHANS_NODE"), virtualValue("/B", "parent-1")))
        ).getFinalSelect();

        String query = dsl.get("$query").toString();
        Assertions.assertTrue(dsl.path("$roots").isEmpty(), dsl.toString());
        Assertions.assertTrue(
            query.contains(
                "{\"$or\":[" +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/A\"}},{\"$missing\":\"#unitups\"}]}," +
                "{\"$and\":[{\"$eq\":{\"#vups\":\"/B\"}},{\"$in\":{\"#allunitups\":[\"parent-1\"]}}]}" +
                "]}"
            ),
            query
        );
        Assertions.assertFalse(query.contains("ORPHANS_NODE"), query);
    }

    @Test
    void shouldKeepCheckedRealNodesAsAlternativeParentsOfVirtualPositions() throws Exception {
        SearchCriteriaEltDto node = new SearchCriteriaEltDto();
        node.setCriteria("NODE");
        node.setCategory(ArchiveSearchConsts.CriteriaCategory.NODES);
        node.setValues(List.of(new CriteriaValue("node-1")));

        JsonNode dsl = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(node, virtualCriteria(virtualValue("/A", "parent-1")))
        ).getFinalSelect();

        Assertions.assertTrue(dsl.path("$roots").isEmpty(), dsl.toString());
        Assertions.assertTrue(dsl.toString().contains("\"#allunitups\":[\"node-1\"]"), dsl.toString());
    }

    @Test
    void shouldRestrictVirtualValueWithoutParentToCheckedRealNodes() throws Exception {
        String dsl = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(nodeCriteria("node-1"), virtualCriteria(virtualValue("/A", "parent-1"), new CriteriaValue("/B")))
        )
            .getFinalSelect()
            .toString();

        Assertions.assertTrue(
            dsl.contains("{\"$eq\":{\"#vups\":\"/B\"}},{\"$in\":{\"#allunitups\":[\"node-1\"]}}"),
            dsl
        );
    }

    @Test
    void shouldKeepRootsWhenNoVirtualPositionCarriesAParent() throws Exception {
        JsonNode dsl = MetadataSearchCriteriaUtils.createSelectMultiQuery(
            List.of(nodeCriteria("node-1"), virtualCriteria(new CriteriaValue("/A")))
        ).getFinalSelect();

        Assertions.assertEquals("node-1", dsl.get("$roots").get(0).asText(), dsl.toString());
    }

    private static SearchCriteriaEltDto nodeCriteria(String nodeId) {
        SearchCriteriaEltDto criteria = new SearchCriteriaEltDto();
        criteria.setCriteria("NODE");
        criteria.setCategory(ArchiveSearchConsts.CriteriaCategory.NODES);
        criteria.setValues(List.of(new CriteriaValue(nodeId)));
        return criteria;
    }

    private static SearchCriteriaEltDto orphansCriteria() {
        return new SearchCriteriaEltDto()
            .setCriteria(ArchiveSearchConsts.ORPHANS_NODE_CRITERIA)
            .setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS)
            .setValues(List.of());
    }

    private static CriteriaValue virtualValue(String path, String parentId) {
        return new CriteriaValue(path).setVirtualNodeRealParentId(parentId);
    }

    private static SearchCriteriaEltDto virtualCriteria(CriteriaValue... values) {
        SearchCriteriaEltDto criteria = new SearchCriteriaEltDto();
        criteria.setCriteria("VIRTUAL");
        criteria.setCategory(ArchiveSearchConsts.CriteriaCategory.FIELDS);
        criteria.setOperator("EQ");
        criteria.setValues(List.of(values));
        return criteria;
    }
}
