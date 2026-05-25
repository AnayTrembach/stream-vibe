import getAttrNameFromSelector from "@/utils/getAttrNameFromSelector"

const getPerams = (element, dataAttrSelector) => {
  return JSON.parse(
    element.getAttribute(
      getAttrNameFromSelector(dataAttrSelector)
    )
  )
}

export default getPerams