/*
Copyright © CINES - Centre Informatique National pour l'Enseignement Supérieur (2021)

[dad@cines.fr]

This software is a computer program whose purpose is to provide
a web application to create, edit, import and export archive
profiles based on the french SEDA standard
(https://redirect.francearchives.fr/seda/).


This software is governed by the CeCILL-C  license under French law and
abiding by the rules of distribution of free software.  You can  use,
modify and/ or redistribute the software under the terms of the CeCILL-C
license as circulated by CEA, CNRS and INRIA at the following URL
"http://www.cecill.info".

As a counterpart to the access to the source code and  rights to copy,
modify and redistribute granted by the license, users are provided only
with a limited warranty  and the software's author,  the holder of the
economic rights,  and the successive licensors  have only  limited
liability.

In this respect, the user's attention is drawn to the risks associated
with loading,  using,  modifying and/or developing or reproducing the
software by the user in light of its specific status of free software,
that may mean  that it is complicated to manipulate,  and  that  also
therefore means  that it is reserved for developers  and  experienced
professionals having in-depth computer knowledge. Users are therefore
encouraged to load and test the software's suitability as regards their
requirements in conditions enabling the security of their systems and/or
data to be ensured and,  more generally, to use and operate it in the
same conditions as regards security.

The fact that you are presently reading this means that you have had
knowledge of the CeCILL-C license and that you accept its terms.
*/
package fr.gouv.vitamui.pastis.common.dto;

import fr.gouv.vitamui.pastis.common.util.RNGConstants;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class ElementRNGTest {

    @Test
    void setDataForParentElementOrAttribute_should_fallback_to_types_map_when_node_has_no_declared_type() {
        // "Size" is only known to RNGConstants.getTypesMap() (-> positiveInteger), the <data> node itself
        // carries no "type" attribute.
        final ElementProperties parentNode = elementNamed("Size");
        final ElementRNG elementParent = rngNode("element", null);
        final ElementRNG dataNode = rngNode("data", null);
        dataNode.setParent(elementParent);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, dataNode);

        assertThat(parentNode.getDataType()).isEqualTo(RNGConstants.getTypesMap().get("Size").getLabel());
    }

    @Test
    void setDataForParentElementOrAttribute_should_fallback_to_types_map_for_a_choice_of_several_types() {
        // <choice><data type="dateTime"/><data type="date"/></choice> (e.g. TransactedDate in PA_Exemple.rng):
        // neither alternative must be kept, the internal table is the source of truth here.
        final ElementProperties parentNode = elementNamed("TransactedDate");
        final ElementRNG choiceParent = rngNode("choice", null);
        final ElementRNG firstValue = rngNode("data", "dateTime");
        firstValue.setParent(choiceParent);
        final ElementRNG secondValue = rngNode("data", "date");
        secondValue.setParent(choiceParent);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, firstValue);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, secondValue);

        assertThat(parentNode.getDataType()).isEqualTo(RNGConstants.getTypesMap().get("TransactedDate").getLabel());
    }

    @Test
    void setDataForParentElementOrAttribute_should_leave_dataType_null_for_an_unmapped_choice() {
        // Same as above, but the element name has no entry in RNGConstants.getTypesMap(): no type can be
        // derived, and none of the choice's alternatives should be picked up either.
        final ElementProperties parentNode = elementNamed("Choice1");
        final ElementRNG choiceParent = rngNode("choice", null);
        final ElementRNG firstValue = rngNode("value", "string");
        firstValue.setParent(choiceParent);
        final ElementRNG secondValue = rngNode("value", "token");
        secondValue.setParent(choiceParent);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, firstValue);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, secondValue);

        assertThat(parentNode.getDataType()).isNull();
    }

    @Test
    void setDataForParentElementOrAttribute_should_detect_a_choice_of_types_behind_an_intermediate_group() {
        // <choice><group><data type="token"/></group><data type="string"/></choice>: the first alternative sits
        // behind an intermediate <group>, so the choice detection must climb past it rather than only checking
        // the value's immediate parent, or "token" would wrongly be locked in as the parent's dataType.
        final ElementProperties parentNode = elementNamed("Choice1");
        final ElementRNG choiceParent = rngNode("choice", null);
        final ElementRNG groupNode = rngNode("group", null);
        groupNode.setParent(choiceParent);
        final ElementRNG firstValue = rngNode("data", "token");
        firstValue.setParent(groupNode);
        final ElementRNG secondValue = rngNode("data", "string");
        secondValue.setParent(choiceParent);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, firstValue);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, secondValue);

        assertThat(parentNode.getDataType()).isNull();
    }

    @Test
    void setDataForParentElementOrAttribute_should_ignore_the_type_of_a_value_declared_inside_except() {
        // <data><except><value type="token">N/A</value></except></data> : the <data> itself has no declared
        // type and "NotInTypesMap" is unknown to RNGConstants.getTypesMap(), so without the except guard the
        // except's own value would wrongly be picked up as the parent dataType, valueOrData and value.
        final ElementProperties parentNode = elementNamed("NotInTypesMap");
        final ElementRNG elementParent = rngNode("element", null);
        final ElementRNG dataNode = rngNode("data", null);
        dataNode.setParent(elementParent);
        final ElementRNG exceptNode = rngNode("except", null);
        exceptNode.setParent(dataNode);
        final ElementRNG exceptedValue = rngNode("value", "token");
        exceptedValue.setValue("N/A");
        exceptedValue.setParent(exceptNode);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, dataNode);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, exceptedValue);

        assertThat(parentNode.getDataType()).isNull();
        assertThat(parentNode.getValueOrData()).isEqualTo("data");
        assertThat(parentNode.getValue()).isNull();
    }

    @Test
    void setDataForParentElementOrAttribute_should_ignore_values_excluded_through_a_nested_choice() {
        // <data><except><choice><value>N/A</value><value>NC</value></choice></except></data> : the excluded
        // values sit under an intermediate <choice>, so the except guard must climb past it rather than only
        // checking the value's immediate parent.
        final ElementProperties parentNode = elementNamed("NotInTypesMap");
        final ElementRNG elementParent = rngNode("element", null);
        final ElementRNG dataNode = rngNode("data", null);
        dataNode.setParent(elementParent);
        final ElementRNG exceptNode = rngNode("except", null);
        exceptNode.setParent(dataNode);
        final ElementRNG choiceNode = rngNode("choice", null);
        choiceNode.setParent(exceptNode);
        final ElementRNG firstExcludedValue = rngNode("value", "token");
        firstExcludedValue.setValue("N/A");
        firstExcludedValue.setParent(choiceNode);
        final ElementRNG secondExcludedValue = rngNode("value", "token");
        secondExcludedValue.setValue("NC");
        secondExcludedValue.setParent(choiceNode);

        ElementRNG.setDataForParentElementOrAttribute(parentNode, dataNode);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, firstExcludedValue);
        ElementRNG.setDataForParentElementOrAttribute(parentNode, secondExcludedValue);

        assertThat(parentNode.getDataType()).isNull();
        assertThat(parentNode.getValueOrData()).isEqualTo("data");
        assertThat(parentNode.getValue()).isNull();
    }

    private static ElementProperties elementNamed(String name) {
        final ElementProperties element = new ElementProperties();
        element.setName(name);
        element.setType(RNGConstants.MetadaDataType.ELEMENT.getLabel());
        return element;
    }

    private static ElementRNG rngNode(String type, String dataType) {
        final ElementRNG node = new ElementRNG();
        node.setType(type);
        node.setDataType(dataType);
        return node;
    }
}
