# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,670、ページの関数の一番上の関数 1,604、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22845 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30654 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29683 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24231 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5142 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22589 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27541 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25659 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34163 | 205 | settings | 0520-settings.js |
| openPlot | 13476 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16395 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24876 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21675 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32412 | 193 | tools | 0480-tools-1.js |
| openWhole | 8911 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18989 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31392 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20668 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19755 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16618 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21467 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29283 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11225 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25968 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32166 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17183 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16140 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15894 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14179 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21141 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1683 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2674 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27775 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1557 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10647 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1690 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2180 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2415 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26141 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8045 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2639 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26269 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29556 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1687 | 46 | 2 | keepLine, releaseKept |
| histSel | 1665 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1692 | 7 | 2 | liveCell, liveCellOff |
| page | 1974 | 7 | 2 | setPage, settingsChanged |
| sugData | 12301 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36298 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1665 | 4 | 2 | closeNews, showNews |
| memory | 1667 | 4 | 2 | memAdd, memOp |
| fromBand | 1693 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 535 | 3 | 2 | ansAgain, ansBack |
| committing | 5119 | 3 | 2 | commit, commitWork |
| stopping | 5119 | 3 | 2 | commit, commitWork |
| skinTip | 36363 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1665 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1692 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1763 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1691 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5119 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11760 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12301 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34984 | 1 | 2 | clearHistImport, importHistory |
| S | 802 | 80 | 1 | openSettings |
| NF | 873 | 45 | 1 | applyNumFmt |
| commaMode | 873 | 35 | 1 | applyNumFmt |
| engineReady | 3234 | 11 | 1 | startEngine |
| ansNos | 1574 | 8 | 1 | setAnsNos |
| PRO | 1124 | 6 | 1 | proChanged |
| keysFolded | 2224 | 6 | 1 | foldKeys |
| dualKeys | 2180 | 5 | 1 | applyDualKeys |
| histTouching | 1706 | 4 | 1 | histTouchEnd |
| rpnKeys | 2133 | 4 | 1 | buildKeypad |
| digitsSeen | 26985 | 4 | 1 | digitsMark |
| histReveal | 1696 | 3 | 1 | revealHistLine |
| pinch | 1823 | 3 | 1 | bindPinch |
| engineName | 34497 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 545 | 2 | 1 | setAnsFromPage |
| liveRes | 1691 | 2 | 1 | showPreview |
| progEl | 2352 | 2 | 1 | progBand |
| previewTimer | 3234 | 2 | 1 | exprChanged |
| busyTimer | 5119 | 2 | 1 | commitWork |
| flashTimer | 5416 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 753 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 551 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 731 | 1 | — | 0040-settings.js |
| clampText | 732 | 1 | — | 0040-settings.js |
| textFactor | 733 | 1 | — | 0040-settings.js |
| textScale | 734 | 1 | — | 0040-settings.js |
| histScale | 735 | 1 | — | 0040-settings.js |
| wrapMode | 743 | 1 | — | 0040-settings.js |
| wrapChars | 744 | 1 | — | 0040-settings.js |
| applyWrap | 745 | 5 | — | 0040-settings.js |
| applyTextSize | 754 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 770 | 5 | refitT | 0040-settings.js |
| setTextFactor | 777 | 8 | — | 0040-settings.js |
| saveSettings | 835 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 855 | 4 | — | 0050-number-format.js |
| localeFormat | 862 | 11 | — | 0050-number-format.js |
| groupLike | 880 | 14 | — | 0050-number-format.js |
| applyNumFmt | 895 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 927 | 14 | — | 0050-number-format.js |
| isDigit | 941 | 1 | — | 0050-number-format.js |
| ungroupDots | 947 | 5 | — | 0050-number-format.js |
| toInternal | 952 | 10 | — | 0050-number-format.js |
| basedPoint | 963 | 1 | — | 0050-number-format.js |
| toDisplay | 965 | 8 | — | 0050-number-format.js |
| mathSource | 990 | 13 | — | 0050-number-format.js |
| commaMath | 1004 | 17 | — | 0050-number-format.js |
| decSign | 1022 | 1 | — | 0050-number-format.js |
| digitSpaces | 1034 | 22 | — | 0050-number-format.js |
| groupedRun | 1059 | 11 | — | 0050-number-format.js |
| barsProblem | 1073 | 5 | — | 0050-number-format.js |
| formatProblem | 1079 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1125 | 8 | — | 0060-pro.js |
| proOffered | 1133 | 1 | — | 0060-pro.js |
| hasPro | 1134 | 1 | — | 0060-pro.js |
| proGate | 1205 | 6 | — | 0060-pro.js |
| maxPrecision | 1211 | 1 | — | 0060-pro.js |
| try3dLeft | 1221 | 4 | — | 0060-pro.js |
| can3d | 1225 | 1 | — | 0060-pro.js |
| may3d | 1227 | 1 | — | 0060-pro.js |
| open3dOk | 1229 | 6 | — | 0060-pro.js |
| startTry3d | 1235 | 6 | — | 0060-pro.js |
| endTry3d | 1242 | 7 | — | 0060-pro.js |
| showTry3d | 1249 | 1 | — | 0060-pro.js |
| trycadLeft | 1254 | 1 | — | 0060-pro.js |
| trycadMark | 1258 | 1 | — | 0060-pro.js |
| trycadWasOn | 1259 | 1 | — | 0060-pro.js |
| cadOk | 1260 | 12 | — | 0060-pro.js |
| endTrycad | 1272 | 6 | — | 0060-pro.js |
| left3d | 1280 | 6 | — | 0060-pro.js |
| reviewApi | 1310 | 4 | — | 0060-pro.js |
| reviewRec | 1314 | 1 | — | 0060-pro.js |
| installTime | 1322 | 6 | — | 0060-pro.js |
| reviewWhy | 1329 | 22 | — | 0060-pro.js |
| reviewMoment | 1352 | 6 | — | 0060-pro.js |
| askReview | 1358 | 6 | — | 0060-pro.js |
| reviewNote | 1364 | 1 | — | 0060-pro.js |
| noteUse | 1370 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1375 | 9 | — | 0060-pro.js |
| reviewDone | 1385 | 7 | — | 0060-pro.js |
| decimalsOnly | 1399 | 1 | — | 0060-pro.js |
| optsFor | 1400 | 4 | — | 0060-pro.js |
| addNotes | 1407 | 4 | — | 0060-pro.js |
| exactBeside | 1414 | 4 | — | 0060-pro.js |
| plainerForms | 1418 | 16 | — | 0060-pro.js |
| engineOpts | 1434 | 7 | — | 0060-pro.js |
| timeLimit | 1464 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1482 | 14 | — | 0070-history.js |
| histLineCheck | 1522 | 16 | — | 0070-history.js |
| validAnsNo | 1538 | 1 | — | 0070-history.js |
| histNoOf | 1556 | 1 | — | 0070-history.js |
| numberLines | 1559 | 6 | histNo | 0070-history.js |
| ansSkip | 1573 | 1 | — | 0070-history.js |
| setAnsNos | 1582 | 4 | ansNos | 0070-history.js |
| ansOf | 1588 | 13 | — | 0070-history.js |
| ansFollowHistory | 1603 | 12 | — | 0070-history.js |
| ansNowIndex | 1616 | 6 | — | 0070-history.js |
| toAsk | 1637 | 1 | — | 0070-history.js |
| askUses | 1638 | 16 | — | 0070-history.js |
| saveHistoryNow | 1655 | 1 | — | 0070-history.js |
| trimHistory | 1658 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1717 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1723 | 1 | — | 0080-elements-1.js |
| histUser | 1724 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1725 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1751 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1766 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1777 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1799 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1805 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1824 | 1 | — | 0080-elements-1.js |
| pinchApply | 1827 | 9 | — | 0080-elements-1.js |
| freezeLong | 1840 | 9 | — | 0080-elements-1.js |
| thawLong | 1849 | 1 | — | 0080-elements-1.js |
| bindPinch | 1850 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1960 | 1 | — | 0080-elements-1.js |
| makeKey | 1999 | 44 | — | 0080-elements-1.js |
| bindPress | 2046 | 26 | — | 0080-elements-1.js |
| openVarPop | 2075 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2089 | 1 | — | 0080-elements-1.js |
| symPage | 2093 | 23 | — | 0080-elements-1.js |
| symFields | 2117 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2134 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2182 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2205 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2206 | 12 | — | 0080-elements-1.js |
| foldKeys | 2225 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2241 | 35 | — | 0080-elements-1.js |
| setPage | 2276 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2289 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2302 | 9 | — | 0080-elements-1.js |
| progOn | 2322 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2323 | 4 | — | 0080-elements-1.js |
| progType | 2328 | 7 | — | 0080-elements-1.js |
| progInt | 2336 | 5 | — | 0080-elements-1.js |
| progParts | 2341 | 11 | — | 0080-elements-1.js |
| progBand | 2353 | 10 | progEl | 0080-elements-1.js |
| progSave | 2363 | 1 | — | 0080-elements-1.js |
| rpnClean | 2379 | 9 | — | 0080-elements-1.js |
| rpnItem | 2389 | 8 | — | 0080-elements-1.js |
| rpnLine | 2398 | 1 | — | 0080-elements-1.js |
| rpnFill | 2400 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2407 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2414 | 1 | — | 0080-elements-1.js |
| rpnSave | 2416 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2417 | 1 | — | 0080-elements-1.js |
| rpnKey | 2421 | 7 | — | 0080-elements-1.js |
| rpnArg | 2431 | 14 | — | 0080-elements-1.js |
| rpnWork | 2448 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2458 | 1 | — | 0080-elements-1.js |
| rpnTake | 2459 | 15 | — | 0080-elements-1.js |
| rpnOp | 2474 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2499 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2510 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2521 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2527 | 7 | — | 0080-elements-1.js |
| rpnShown | 2538 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2551 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2582 | 6 | — | 0080-elements-1.js |
| progRefresh | 2589 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2594 | 37 | — | 0080-elements-1.js |
| offerUndo | 2640 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2645 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2663 | 8 | — | 0080-elements-1.js |
| tgt | 2675 | 1 | — | 0080-elements-1.js |
| targetChanged | 2676 | 1 | — | 0080-elements-1.js |
| boxSelected | 2678 | 1 | — | 0080-elements-1.js |
| insert | 2679 | 32 | — | 0080-elements-1.js |
| naturalKey | 2716 | 17 | — | 0080-elements-1.js |
| naturalMove | 2735 | 11 | — | 0080-elements-1.js |
| mlOn | 2753 | 1 | — | 0080-elements-1.js |
| mlSetup | 2764 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2793 | 1 | — | 0080-elements-1.js |
| mlFromField | 2796 | 12 | — | 0080-elements-1.js |
| mlChanged | 2809 | 12 | — | 0080-elements-1.js |
| mlWords | 2822 | 5 | — | 0080-elements-1.js |
| mlTeX | 2832 | 15 | — | 0080-elements-1.js |
| mlInsert | 2848 | 11 | — | 0080-elements-1.js |
| mlAction | 2860 | 9 | — | 0080-elements-1.js |
| action | 2869 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2959 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3077 | 14 | — | 0080-elements-1.js |
| autosize | 3091 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3113 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3120 | 15 | — | 0080-elements-1.js |
| revealX | 3135 | 15 | — | 0080-elements-1.js |
| focusExpr | 3150 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3168 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3201 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3217 | 7 | — | 0090-elements-2.js |
| normalizeField | 3224 | 7 | — | 0090-elements-2.js |
| noteField | 3241 | 9 | — | 0090-elements-2.js |
| stepField | 3250 | 13 | — | 0090-elements-2.js |
| syncTyping | 3265 | 1 | — | 0090-elements-2.js |
| exprChanged | 3266 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3287 | 1 | — | 0090-elements-2.js |
| asRead | 3288 | 1 | — | 0090-elements-2.js |
| treeProblem | 3290 | 16 | — | 0090-elements-2.js |
| isOpen | 3307 | 1 | — | 0090-elements-2.js |
| updateMathView | 3311 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3341 | 8 | — | 0090-elements-2.js |
| mathMarks | 3352 | 9 | — | 0090-elements-2.js |
| naturalSource | 3364 | 8 | — | 0090-elements-2.js |
| revealAt | 3372 | 10 | — | 0090-elements-2.js |
| revealIn | 3383 | 5 | — | 0090-elements-2.js |
| inputNotes | 3420 | 74 | — | 0090-elements-2.js |
| withNotes | 3496 | 10 | — | 0090-elements-2.js |
| previewFor | 3508 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3535 | 9 | — | 0090-elements-2.js |
| previewRefs | 3547 | 9 | — | 0090-elements-2.js |
| runPreview | 3556 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3593 | 16 | — | 0090-elements-2.js |
| shownText | 3610 | 6 | — | 0090-elements-2.js |
| displayResult | 3616 | 6 | — | 0090-elements-2.js |
| copyResultText | 3624 | 5 | — | 0090-elements-2.js |
| latexOf | 3632 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3666 | 20 | — | 0090-elements-2.js |
| ungroupText | 3688 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3694 | 4 | — | 0090-elements-2.js |
| resultText | 3698 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3709 | 40 | — | 0090-elements-2.js |
| supText | 3762 | 1 | — | 0090-elements-2.js |
| topApprox | 3764 | 13 | — | 0090-elements-2.js |
| resultLines | 3778 | 7 | — | 0090-elements-2.js |
| hasUnits | 3786 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3792 | 7 | — | 0090-elements-2.js |
| numberNodes | 3802 | 41 | — | 0090-elements-2.js |
| plainInto | 3844 | 14 | — | 0090-elements-2.js |
| groupText | 3864 | 14 | — | 0090-elements-2.js |
| mathWords | 3882 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3946 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3977 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4014 | 7 | — | 0090-elements-2.js |
| showResult | 4021 | 20 | — | 0090-elements-2.js |
| showReply | 4041 | 1 | — | 0090-elements-2.js |
| fitLines | 4044 | 27 | — | 0090-elements-2.js |
| isMathWord | 4074 | 1 | — | 0090-elements-2.js |
| mathResult | 4077 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4218 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4219 | 6 | — | 0090-elements-2.js |
| localMessage | 4225 | 13 | — | 0090-elements-2.js |
| sayable | 4246 | 1 | — | 0090-elements-2.js |
| POLE | 4247 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4248 | 1 | — | 0090-elements-2.js |
| typedCall | 4250 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4254 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4265 | 1 | — | 0100-giac-1.js |
| casKind | 4269 | 4 | — | 0100-giac-1.js |
| casUnsolved | 4274 | 7 | — | 0100-giac-1.js |
| typedDecimal | 4284 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4285 | 5 | — | 0100-giac-1.js |
| casAntiOdd | 4294 | 7 | — | 0100-giac-1.js |
| casHint | 4302 | 13 | — | 0100-giac-1.js |
| casLoad | 4318 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4322 | 9 | — | 0100-giac-1.js |
| casFailText | 4333 | 1 | — | 0100-giac-1.js |
| casPlain | 4340 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4341 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4346 | 6 | — | 0100-giac-1.js |
| casSame | 4354 | 5 | — | 0100-giac-1.js |
| casNum | 4375 | 6 | — | 0100-giac-1.js |
| casClose | 4383 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4388 | 1 | — | 0100-giac-1.js |
| listOf | 4389 | 1 | — | 0100-giac-1.js |
| casCheck | 4390 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4497 | 5 | — | 0100-giac-1.js |
| casDefinite | 4507 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4559 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4589 | 21 | — | 0100-giac-1.js |
| topSplit | 4611 | 9 | — | 0100-giac-1.js |
| casAngled | 4625 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4631 | 12 | — | 0100-giac-1.js |
| casSigned | 4646 | 9 | — | 0100-giac-1.js |
| casTry | 4655 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4790 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4811 | 57 | — | 0100-giac-1.js |
| topArgs | 4869 | 10 | — | 0100-giac-1.js |
| orderNote | 4883 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4886 | 1 | — | 0100-giac-1.js |
| engineForm | 4887 | 1 | — | 0100-giac-1.js |
| exactAgain | 4898 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4909 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4946 | 15 | — | 0100-giac-1.js |
| quantityName | 4961 | 1 | — | 0100-giac-1.js |
| dimText | 4963 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4975 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4980 | 25 | — | 0100-giac-1.js |
| showPreview | 5013 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5025 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5026 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5027 | 36 | — | 0100-giac-1.js |
| inchHint | 5066 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5077 | 1 | — | 0100-giac-1.js |
| symbolNote | 5080 | 20 | — | 0100-giac-1.js |
| inchNote | 5100 | 11 | — | 0100-giac-1.js |
| cutMessage | 5112 | 6 | — | 0100-giac-1.js |
| commit | 5130 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5142 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5410 | 1 | — | 0100-giac-1.js |
| keptStale | 5411 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5413 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5417 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5424 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5468 | 19 | — | 0100-giac-1.js |
| releaseKept | 5489 | 31 | kept | 0100-giac-1.js |
| keptCut | 5526 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5574 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5598 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5608 | 16 | — | 0100-giac-1.js |
| definitionMade | 5624 | 30 | — | 0100-giac-1.js |
| setInput | 5654 | 9 | — | 0100-giac-1.js |
| hasAns | 5669 | 1 | — | 0110-giac-2.js |
| ansResolved | 5670 | 13 | — | 0110-giac-2.js |
| ansAgain | 5688 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5712 | 7 | — | 0110-giac-2.js |
| announce | 5744 | 7 | — | 0110-giac-2.js |
| formBoxes | 5777 | 1 | — | 0110-giac-2.js |
| cfRow | 5779 | 1 | — | 0110-giac-2.js |
| cfCol | 5780 | 1 | — | 0110-giac-2.js |
| cfOp | 5781 | 1 | — | 0110-giac-2.js |
| cfBig | 5782 | 1 | — | 0110-giac-2.js |
| cfT | 5783 | 1 | — | 0110-giac-2.js |
| cfLbl | 5784 | 1 | — | 0110-giac-2.js |
| textWidth | 5884 | 1 | — | 0110-giac-2.js |
| cfTeX | 5886 | 1 | — | 0110-giac-2.js |
| renderTeX | 5887 | 4 | — | 0110-giac-2.js |
| scanBox | 5895 | 11 | — | 0110-giac-2.js |
| boxText | 5907 | 5 | — | 0110-giac-2.js |
| isName | 5912 | 1 | — | 0110-giac-2.js |
| asUnknown | 5915 | 5 | — | 0110-giac-2.js |
| formUnknown | 5923 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5925 | 9 | — | 0110-giac-2.js |
| formVar | 5935 | 5 | — | 0110-giac-2.js |
| formValue | 5940 | 10 | — | 0110-giac-2.js |
| eqNames | 5951 | 4 | — | 0110-giac-2.js |
| countEq | 5955 | 1 | — | 0110-giac-2.js |
| formProblems | 5957 | 36 | — | 0110-giac-2.js |
| formMissing | 5994 | 9 | — | 0110-giac-2.js |
| openForm | 6004 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6127 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6189 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6213 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6263 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6267 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6302 | 7 | — | 0110-giac-2.js |
| showCellPos | 6309 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6314 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6342 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6352 | 1 | — | 0110-giac-2.js |
| buildEquations | 6353 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6387 | 2 | — | 0110-giac-2.js |
| removeEquation | 6389 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6400 | 6 | — | 0110-giac-2.js |
| eqSide | 6407 | 5 | — | 0110-giac-2.js |
| solveExpr | 6412 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6426 | 4 | — | 0110-giac-2.js |
| closeForm | 6430 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6442 | 4 | — | 0110-giac-2.js |
| focusBox | 6449 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6458 | 11 | — | 0110-giac-2.js |
| formEnter | 6472 | 17 | — | 0110-giac-2.js |
| formChanged | 6489 | 67 | — | 0110-giac-2.js |
| revealResult | 6560 | 14 | — | 0110-giac-2.js |
| formInsert | 6575 | 17 | — | 0110-giac-2.js |
| formCalculate | 6592 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6625 | 8 | — | 0110-giac-2.js |
| formRestore | 6633 | 8 | — | 0110-giac-2.js |
| formRemember | 6642 | 19 | — | 0110-giac-2.js |
| keepDraft | 6664 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6669 | 5 | — | 0110-giac-2.js |
| formStep | 6675 | 14 | — | 0110-giac-2.js |
| formClear | 6689 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6700 | 23 | — | 0110-giac-2.js |
| matrixCells | 6724 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6734 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6747 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6764 | 11 | — | 0110-giac-2.js |
| pasteValue | 6777 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6785 | 10 | — | 0110-giac-2.js |
| pastedValues | 6796 | 12 | — | 0110-giac-2.js |
| pasteText | 6810 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6816 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6883 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6892 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6921 | 27 | — | 0110-giac-2.js |
| parseBlock | 6948 | 17 | — | 0110-giac-2.js |
| formPaste | 6965 | 42 | — | 0110-giac-2.js |
| splitTop | 7009 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7020 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7063 | 8 | — | 0110-giac-2.js |
| hasX | 7077 | 1 | — | 0110-giac-2.js |
| r6 | 7078 | 1 | — | 0110-giac-2.js |
| eqVars | 7079 | 4 | — | 0110-giac-2.js |
| formGraphable | 7083 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7103 | 11 | — | 0110-giac-2.js |
| around | 7114 | 1 | — | 0110-giac-2.js |
| pairText | 7115 | 1 | — | 0110-giac-2.js |
| formGraph | 7116 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7200 | 11 | — | 0120-giac-3.js |
| plotSystem | 7212 | 15 | — | 0120-giac-3.js |
| matrixRows | 7238 | 15 | — | 0120-giac-3.js |
| graphRoute | 7253 | 32 | — | 0120-giac-3.js |
| graphOf | 7285 | 23 | — | 0120-giac-3.js |
| graphLabel | 7309 | 2 | — | 0120-giac-3.js |
| plottable | 7316 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7325 | 1 | — | 0120-giac-3.js |
| beforeClose | 7327 | 4 | — | 0120-giac-3.js |
| selectBox | 7333 | 17 | — | 0120-giac-3.js |
| firstPart | 7352 | 5 | — | 0120-giac-3.js |
| referenceParts | 7370 | 1 | — | 0120-giac-3.js |
| referenceText | 7371 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7372 | 1 | — | 0120-giac-3.js |
| lineRefs | 7374 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7375 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7397 | 16 | — | 0120-giac-3.js |
| rowValue | 7443 | 7 | — | 0120-giac-3.js |
| insertText | 7453 | 8 | — | 0120-giac-3.js |
| wrapValue | 7461 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7475 | 7 | — | 0120-giac-3.js |
| roundHowText | 7483 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7489 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7514 | 4 | — | 0120-giac-3.js |
| wideDec | 7521 | 1 | — | 0120-giac-3.js |
| withZeros | 7523 | 5 | — | 0120-giac-3.js |
| sureZeros | 7529 | 9 | — | 0120-giac-3.js |
| halfUlp | 7539 | 6 | — | 0120-giac-3.js |
| keptValue | 7552 | 7 | — | 0120-giac-3.js |
| applyUnc | 7561 | 12 | — | 0120-giac-3.js |
| settlePM | 7577 | 1 | — | 0120-giac-3.js |
| settleUnc | 7582 | 22 | — | 0120-giac-3.js |
| pmRight | 7621 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7622 | 1 | — | 0120-giac-3.js |
| lossKind | 7623 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7638 | 1 | — | 0120-giac-3.js |
| lossFound | 7641 | 17 | — | 0120-giac-3.js |
| settleLoss | 7660 | 31 | — | 0120-giac-3.js |
| lossPreview | 7693 | 6 | — | 0120-giac-3.js |
| decParts | 7701 | 6 | — | 0120-giac-3.js |
| sigDigits | 7708 | 1 | — | 0120-giac-3.js |
| roundSig | 7710 | 12 | — | 0120-giac-3.js |
| decAgree | 7723 | 7 | — | 0120-giac-3.js |
| curPrecision | 7731 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7735 | 1 | — | 0120-giac-3.js |
| ansBack | 7751 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7769 | 1 | — | 0120-giac-3.js |
| bigGet | 7775 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7778 | 1 | — | 0120-giac-3.js |
| bigTried | 7779 | 1 | — | 0120-giac-3.js |
| hpGet | 7780 | 1 | — | 0120-giac-3.js |
| selUnc | 7784 | 5 | — | 0120-giac-3.js |
| lineUsable | 7790 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7792 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7796 | 5 | — | 0120-giac-3.js |
| refApprox | 7802 | 12 | — | 0120-giac-3.js |
| refineRefs | 7818 | 31 | — | 0120-giac-3.js |
| askExact | 7855 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7863 | 10 | — | 0120-giac-3.js |
| knowSure | 7875 | 26 | — | 0120-giac-3.js |
| sureRefs | 7902 | 1 | — | 0120-giac-3.js |
| lineAgain | 7908 | 1 | — | 0120-giac-3.js |
| bigExact | 7909 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7951 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7963 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7969 | 4 | — | 0120-giac-3.js |
| insertResult | 7974 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8012 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8021 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8023 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8029 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8030 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8038 | 1 | — | 0120-giac-3.js |
| renderHistory | 8046 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8085 | 4 | — | 0120-giac-3.js |
| drawOlder | 8089 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8104 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8108 | 12 | — | 0120-giac-3.js |
| historyItem | 8121 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8184 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8210 | 16 | — | 0120-giac-3.js |
| oneItems | 8232 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8233 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8234 | 11 | — | 0120-giac-3.js |
| oneLines | 8245 | 14 | — | 0120-giac-3.js |
| edgeFade | 8261 | 6 | — | 0120-giac-3.js |
| fadeSel | 8271 | 1 | — | 0120-giac-3.js |
| fadesIn | 8272 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8285 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8294 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8320 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8371 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8372 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8380 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8414 | 92 | — | 0120-giac-3.js |
| functionOfX | 8509 | 8 | — | 0120-giac-3.js |
| outerParens | 8518 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8537 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8596 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8606 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8629 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8633 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8645 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8658 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8661 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8681 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8688 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8695 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8725 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8729 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8749 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8864 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8911 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9100 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9165 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9197 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9218 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10332 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10346 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10355 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10356 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10373 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10377 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10378 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10390 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10401 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10463 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10502 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10631 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10673 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10680 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10681 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10693 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10694 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10695 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10696 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10702 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10728 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10736 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10802 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10844 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10853 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10862 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10871 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10881 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10895 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10911 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10916 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10928 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10929 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10931 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10934 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10941 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10953 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10954 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10956 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10965 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10980 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10991 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10992 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11009 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11025 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11040 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11054 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11055 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11057 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11105 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11123 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11131 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11152 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11153 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11164 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11177 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11211 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11225 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11379 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11570 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11599 | 17 | — | 0150-a-line-of-the.js |
| panel | 11618 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11663 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11732 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11740 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11761 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11766 | 14 | — | 0160-examples.js |
| runStarter | 11780 | 6 | nextOpts | 0160-examples.js |
| useExample | 11930 | 5 | — | 0160-examples.js |
| openExamples | 11935 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11969 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12004 | 7 | — | 0170-catalogs.js |
| catName | 12048 | 1 | — | 0170-catalogs.js |
| openCatalog | 12167 | 73 | — | 0170-catalogs.js |
| catalogRow | 12240 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12274 | 11 | — | 0170-catalogs.js |
| useItem | 12285 | 5 | — | 0170-catalogs.js |
| unitText | 12327 | 5 | — | 0170-catalogs.js |
| loadSugData | 12332 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12339 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12367 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12383 | 15 | — | 0170-catalogs.js |
| unitsIn | 12400 | 14 | — | 0170-catalogs.js |
| unitNote | 12414 | 1 | — | 0170-catalogs.js |
| conversionChips | 12449 | 13 | — | 0170-catalogs.js |
| nameChips | 12464 | 40 | — | 0170-catalogs.js |
| unitCategory | 12505 | 4 | — | 0170-catalogs.js |
| showSuggest | 12509 | 11 | — | 0170-catalogs.js |
| applySuggest | 12521 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12542 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12584 | 62 | — | 0170-catalogs.js |
| argContext | 12651 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12669 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12705 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12733 | 1 | — | 0180-plot.js |
| topParts | 12735 | 12 | — | 0180-plot.js |
| topEquals | 12748 | 9 | — | 0180-plot.js |
| lineItems | 12760 | 28 | — | 0180-plot.js |
| equal2dKey | 12792 | 1 | — | 0180-plot.js |
| equal2dFor | 12793 | 9 | — | 0180-plot.js |
| plotItems | 12802 | 7 | — | 0180-plot.js |
| itemDefines | 12812 | 1 | — | 0180-plot.js |
| boxKind | 12826 | 1 | — | 0180-plot.js |
| tRange | 12828 | 1 | — | 0180-plot.js |
| sampleCurve | 12830 | 27 | — | 0180-plot.js |
| marchCells | 12859 | 48 | — | 0180-plot.js |
| gridAxis | 12907 | 1 | — | 0180-plot.js |
| computeImplicit | 12909 | 50 | — | 0180-plot.js |
| implicitWindow | 12960 | 8 | — | 0180-plot.js |
| shownExpr | 12971 | 1 | — | 0180-plot.js |
| setItems | 12972 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13012 | 1 | — | 0190-sliders.js |
| sliderLetters | 13014 | 10 | — | 0190-sliders.js |
| withSliders | 13025 | 7 | — | 0190-sliders.js |
| sliderOf | 13035 | 9 | — | 0190-sliders.js |
| sliderSet | 13044 | 5 | — | 0190-sliders.js |
| sliderValues | 13049 | 5 | — | 0190-sliders.js |
| sliderShown | 13054 | 1 | — | 0190-sliders.js |
| sliderBox | 13057 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13183 | 22 | — | 0190-sliders.js |
| sliderGif | 13207 | 39 | — | 0190-sliders.js |
| frameWithBand | 13247 | 12 | — | 0190-sliders.js |
| closedCurve | 13261 | 6 | — | 0190-sliders.js |
| selfCrossings | 13273 | 35 | — | 0190-sliders.js |
| crossesItself | 13308 | 38 | — | 0190-sliders.js |
| overlapShare | 13349 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13385 | 1 | — | 0190-sliders.js |
| curveValue | 13386 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13402 | 23 | — | 0190-sliders.js |
| computeCurves | 13425 | 12 | — | 0190-sliders.js |
| curvesBox | 13438 | 8 | — | 0190-sliders.js |
| drawCurves | 13446 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13466 | 10 | — | 0190-sliders.js |
| openPlot | 13476 | 204 | — | 0190-sliders.js |
| openPlotWith | 13688 | 30 | — | 0190-sliders.js |
| askEngine | 13723 | 4 | — | 0190-sliders.js |
| askNumber | 13733 | 4 | — | 0190-sliders.js |
| askText | 13739 | 1 | — | 0190-sliders.js |
| noAnswer | 13742 | 1 | — | 0190-sliders.js |
| withoutC | 13746 | 8 | — | 0190-sliders.js |
| applyPending | 13755 | 45 | — | 0190-sliders.js |
| compute | 13800 | 98 | — | 0190-sliders.js |
| autoView | 13898 | 50 | — | 0190-sliders.js |
| ctlRoom | 13949 | 4 | — | 0190-sliders.js |
| withoutRoom | 13954 | 5 | — | 0190-sliders.js |
| gifRoom | 13960 | 5 | — | 0190-sliders.js |
| niceStep | 13965 | 6 | — | 0190-sliders.js |
| engineNum | 13972 | 3 | — | 0190-sliders.js |
| fmt | 13976 | 7 | — | 0190-sliders.js |
| gridValues | 13985 | 8 | — | 0190-sliders.js |
| viewOk | 13994 | 4 | — | 0190-sliders.js |
| draw | 13998 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14109 | 27 | — | 0190-sliders.js |
| shortValue | 14138 | 10 | — | 0190-sliders.js |
| zoom | 14148 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14179 | 134 | — | 0190-sliders.js |
| showPoint | 14313 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14339 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14387 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14388 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14393 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14409 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14413 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14414 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14429 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14458 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14468 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14489 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14546 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14552 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14563 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14574 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14585 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14610 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14625 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14646 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14660 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14679 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14699 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14712 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14739 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14741 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14746 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14759 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14769 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14788 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14811 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14817 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14825 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14844 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14875 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14887 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14900 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14902 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14907 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14913 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14914 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14917 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14924 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14942 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14969 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15037 | 62 | — | 0230-area.js |
| syncAreaBox | 15100 | 8 | — | 0230-area.js |
| setAreaOpen | 15110 | 11 | — | 0230-area.js |
| revToggled | 15123 | 11 | — | 0230-area.js |
| revFailed | 15142 | 6 | — | 0230-area.js |
| revLit | 15148 | 1 | — | 0230-area.js |
| revTo3d | 15149 | 25 | — | 0230-area.js |
| revHint | 15176 | 13 | — | 0230-area.js |
| revReady | 15191 | 7 | — | 0230-area.js |
| buildShapes | 15202 | 27 | — | 0230-area.js |
| buildShapes2d | 15229 | 1 | — | 0230-area.js |
| drawShape2d | 15232 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15243 | 23 | — | 0230-area.js |
| areaG | 15266 | 1 | — | 0230-area.js |
| areaTyped | 15270 | 1 | — | 0230-area.js |
| areaPairChanged | 15271 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15343 | 16 | — | 0230-area.js |
| findCrossings | 15363 | 34 | — | 0230-area.js |
| crossingsOver | 15400 | 12 | — | 0230-area.js |
| niceNumber | 15414 | 14 | — | 0230-area.js |
| short | 15428 | 1 | — | 0230-area.js |
| numberPart | 15430 | 4 | — | 0230-area.js |
| splitRoots | 15435 | 8 | — | 0230-area.js |
| computeArea | 15446 | 11 | — | 0230-area.js |
| areaKey | 15458 | 4 | — | 0230-area.js |
| showAreaMode | 15462 | 7 | — | 0230-area.js |
| setAreaMode | 15469 | 11 | — | 0230-area.js |
| revealArea | 15481 | 9 | — | 0230-area.js |
| computeAreaOnly | 15491 | 75 | — | 0230-area.js |
| seriesY | 15568 | 11 | — | 0230-area.js |
| drawArea | 15579 | 88 | — | 0230-area.js |
| fmtK | 15668 | 5 | — | 0230-area.js |
| revState | 15674 | 4 | — | 0230-area.js |
| revUndoable | 15678 | 12 | — | 0230-area.js |
| revRestore | 15690 | 7 | — | 0230-area.js |
| revOpen | 15698 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15717 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15718 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15720 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15725 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15737 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15740 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15754 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15788 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15795 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15803 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15823 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15833 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15837 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15892 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15894 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16032 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16059 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16140 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16284 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16316 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16329 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16345 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16346 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16348 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16360 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16373 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16380 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16384 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16395 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16601 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16618 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16784 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16802 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16805 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16829 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16849 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16856 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16881 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16894 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16960 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17074 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17109 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17122 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17152 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17174 | 1 | — | 0260-volume.js |
| shapeTo3d | 17176 | 7 | — | 0260-volume.js |
| buildVolume3d | 17183 | 143 | — | 0260-volume.js |
| volumeAuto | 17328 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17340 | 6 | — | 0260-volume.js |
| drawSphere | 17348 | 25 | — | 0260-volume.js |
| clearVolume | 17374 | 8 | — | 0260-volume.js |
| setVolumeShade | 17384 | 15 | — | 0260-volume.js |
| solidNow | 17407 | 7 | — | 0260-volume.js |
| showSolidValues | 17414 | 17 | — | 0260-volume.js |
| solidRefresh | 17432 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17437 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17444 | 30 | — | 0260-volume.js |
| volumeSetup | 17475 | 10 | — | 0260-volume.js |
| realRegion | 17495 | 10 | — | 0260-volume.js |
| findRealRegion | 17505 | 58 | — | 0260-volume.js |
| signChanges | 17564 | 9 | — | 0260-volume.js |
| polar | 17573 | 1 | — | 0260-volume.js |
| regionExpr | 17576 | 6 | — | 0260-volume.js |
| regionNumeric | 17584 | 10 | — | 0260-volume.js |
| regionDigits | 17595 | 1 | — | 0260-volume.js |
| regionExact | 17601 | 1 | — | 0260-volume.js |
| regionIntegral | 17604 | 9 | — | 0260-volume.js |
| aboutValue | 17614 | 1 | — | 0260-volume.js |
| computeVolume | 17617 | 32 | — | 0260-volume.js |
| encOffer | 17652 | 9 | — | 0260-volume.js |
| computeSurface | 17663 | 64 | — | 0260-volume.js |
| encD | 17750 | 1 | — | 0260-volume.js |
| encGrid | 17752 | 5 | — | 0260-volume.js |
| encParts | 17758 | 22 | — | 0260-volume.js |
| encEdge | 17782 | 14 | — | 0260-volume.js |
| nearSimples | 17797 | 12 | — | 0260-volume.js |
| nearSimple | 17809 | 1 | — | 0260-volume.js |
| shiftSq | 17811 | 1 | — | 0260-volume.js |
| encValues | 17813 | 1 | — | 0260-volume.js |
| encRound | 17815 | 39 | — | 0260-volume.js |
| encRect | 17856 | 33 | — | 0260-volume.js |
| encSum | 17891 | 28 | — | 0260-volume.js |
| encNumeric | 17921 | 6 | — | 0260-volume.js |
| encText | 17928 | 12 | — | 0260-volume.js |
| encExpr | 17942 | 13 | — | 0260-volume.js |
| encIntegral | 17957 | 20 | — | 0260-volume.js |
| encRegion | 17980 | 34 | — | 0260-volume.js |
| computeEnclosed | 18015 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18105 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18106 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18119 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18131 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18152 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18154 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18253 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18325 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18342 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18342 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18344 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18351 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18366 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18374 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18380 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18414 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18424 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18436 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18520 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18526 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18535 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18608 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18610 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18619 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18644 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18675 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18741 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18761 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18774 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18785 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18786 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18792 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18842 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18843 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18849 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18873 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18882 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18913 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18920 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18923 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18930 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18948 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18952 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18976 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18983 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18988 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18989 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19173 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19186 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19236 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19244 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19260 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19294 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19312 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19313 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19320 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19326 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19338 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19343 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19358 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19377 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19398 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19448 | 10 | — | 0290-3d-plot-1.js |
| labText | 19459 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19462 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19463 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19474 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19489 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19494 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19513 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19528 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19557 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19559 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19561 | 1 | — | 0290-3d-plot-1.js |
| digits | 19563 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19573 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19577 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19584 | 29 | — | 0290-3d-plot-1.js |
| digText | 19614 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19623 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19625 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19627 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19631 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19643 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19723 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19732 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19748 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19755 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19928 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19955 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19984 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20005 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20017 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20030 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20043 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20103 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20106 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20135 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20213 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20244 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20286 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20332 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20339 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20345 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20354 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20359 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20365 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20366 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20367 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20371 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20372 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20373 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20381 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20433 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20457 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20514 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20544 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20575 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20599 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20606 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20661 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20668 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20879 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20898 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20941 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20944 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20945 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20947 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20951 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20957 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21072 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21121 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21141 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21276 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21289 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21346 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21467 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21632 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21675 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21875 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21896 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21898 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21909 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21928 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21959 | 1 | — | 0310-3d-plot-3.js |
| pp | 21961 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21964 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21971 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21981 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21988 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22026 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22066 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22074 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22081 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22111 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22113 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22120 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22137 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22151 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22226 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22341 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22411 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22440 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22493 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22518 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22577 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22589 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22841 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22845 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23628 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23641 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23662 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23693 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23914 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23916 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23926 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23932 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23938 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23949 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23950 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23963 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23996 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24010 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24030 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24053 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24077 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24098 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24113 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24133 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24159 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24169 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24192 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24205 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24231 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24761 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24767 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24769 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24788 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24846 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24850 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24856 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24864 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24876 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25079 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25082 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25085 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25086 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25087 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25113 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25120 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25132 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25141 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25161 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25184 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25190 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25194 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25213 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25251 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25295 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25329 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25332 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25338 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25340 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25352 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25365 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25377 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25388 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25407 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25420 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25442 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25449 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25461 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25466 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25511 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25539 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25554 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25591 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25659 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25872 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25897 | 14 | — | 0380-user-definitions.js |
| noteNames | 25912 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25928 | 26 | — | 0380-user-definitions.js |
| renameDef | 25958 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25967 | 1 | — | 0380-user-definitions.js |
| openDefs | 25968 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26115 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26123 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26142 | 9 | — | 0390-exchange-rates.js |
| openRates | 26151 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26185 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26195 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26196 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26205 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26216 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26226 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26270 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26291 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26303 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26316 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26329 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26330 | 28 | — | 0400-history-search-selection.js |
| selKey | 26363 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26364 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26388 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26413 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26421 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26449 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26457 | 12 | — | 0400-history-search-selection.js |
| selMore | 26469 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26542 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26547 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26559 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26560 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26576 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26585 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26610 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26635 | 12 | — | 0410-memory-keys.js |
| showMemory | 26647 | 6 | — | 0410-memory-keys.js |
| memOp | 26659 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26676 | 3 | — | 0410-memory-keys.js |
| memAdd | 26679 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26730 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26747 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26757 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26763 | 5 | — | 0420-what-is-new.js |
| closeNews | 26770 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26771 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26816 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26839 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26840 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26843 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26854 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26856 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26885 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26895 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26900 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26909 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26959 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26961 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26977 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26986 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26995 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27013 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27035 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27053 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27062 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27079 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27082 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27088 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27097 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27107 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27118 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27142 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27163 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27164 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27178 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27184 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27190 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27205 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27309 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27316 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27344 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27350 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27359 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27366 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27375 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27380 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27385 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27386 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27387 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27396 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27401 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27412 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27419 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27443 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27446 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27463 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27494 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27501 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27504 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27507 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27511 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27522 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27541 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27760 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27778 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27780 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27788 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27791 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27800 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27807 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27814 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27842 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27843 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27847 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27859 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27873 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27935 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27968 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28057 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28070 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28103 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28166 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28168 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28204 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28237 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28250 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28264 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28325 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28335 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28345 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28448 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28523 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28573 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28646 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28686 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28691 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28697 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28755 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28764 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28791 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28792 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28838 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28853 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28857 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28863 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28869 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28915 | 1 | — | 0450-conversion.js |
| fuelFrom | 28916 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28919 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28938 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28940 | 5 | — | 0460-statistics-1.js |
| statNum | 28946 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28961 | 5 | — | 0460-statistics-1.js |
| statVal | 28970 | 4 | — | 0460-statistics-1.js |
| statPlain | 28982 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28993 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29005 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29017 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29030 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29037 | 4 | — | 0460-statistics-1.js |
| statMedian | 29047 | 1 | — | 0460-statistics-1.js |
| statSum | 29051 | 5 | — | 0460-statistics-1.js |
| statOne | 29057 | 17 | — | 0460-statistics-1.js |
| allSame | 29077 | 1 | — | 0460-statistics-1.js |
| statLine | 29080 | 17 | — | 0460-statistics-1.js |
| statR2 | 29099 | 10 | — | 0460-statistics-1.js |
| statModels | 29110 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29229 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29239 | 14 | — | 0460-statistics-1.js |
| slipKey | 29281 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29283 | 155 | — | 0460-statistics-1.js |
| importDecode | 29453 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29470 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29491 | 7 | — | 0460-statistics-1.js |
| importParse | 29499 | 33 | — | 0460-statistics-1.js |
| importFailText | 29532 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29543 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29558 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29633 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29657 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29663 | 2 | — | 0460-statistics-1.js |
| noteWord | 29667 | 1 | — | 0460-statistics-1.js |
| noteUses | 29669 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29683 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30359 | 9 | — | 0460-statistics-1.js |
| DISTS | 30369 | 7 | — | 0460-statistics-1.js |
| distCheck | 30378 | 7 | — | 0460-statistics-1.js |
| distPdf | 30386 | 14 | — | 0460-statistics-1.js |
| distMoments | 30421 | 7 | — | 0470-statistics-2.js |
| distRange | 30428 | 8 | — | 0470-statistics-2.js |
| distExpr | 30442 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30459 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30502 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30530 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30546 | 8 | — | 0470-statistics-2.js |
| tickNum | 30554 | 1 | — | 0470-statistics-2.js |
| binStep | 30558 | 10 | — | 0470-statistics-2.js |
| statPoly | 30569 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30590 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30592 | 1 | — | 0470-statistics-2.js |
| statsNow | 30598 | 1 | — | 0470-statistics-2.js |
| statsWith | 30605 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30617 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30640 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30654 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31392 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31777 | 1 | — | 0480-tools-1.js |
| toolMatches | 31778 | 6 | — | 0480-tools-1.js |
| toolTexts | 31789 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31802 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31811 | 4 | — | 0480-tools-1.js |
| toolMoment | 31820 | 1 | — | 0480-tools-1.js |
| toolCopy | 31821 | 1 | — | 0480-tools-1.js |
| toolKeep | 31822 | 1 | — | 0480-tools-1.js |
| toolMemo | 31824 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31825 | 1 | — | 0480-tools-1.js |
| itApi | 31826 | 8 | — | 0480-tools-1.js |
| loadCAD | 31835 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31841 | 4 | — | 0480-tools-1.js |
| cadApi | 31845 | 12 | — | 0480-tools-1.js |
| openCAD | 31857 | 4 | — | 0480-tools-1.js |
| pickCad | 31863 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31888 | 8 | — | 0480-tools-1.js |
| cadArrived | 31896 | 26 | — | 0480-tools-1.js |
| loadAR | 31923 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31926 | 4 | — | 0480-tools-1.js |
| arApi | 31932 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31939 | 3 | — | 0480-tools-1.js |
| loadTech | 31945 | 4 | — | 0480-tools-1.js |
| jsonOf | 31949 | 1 | — | 0480-tools-1.js |
| techApi | 31950 | 23 | — | 0480-tools-1.js |
| openTech | 31973 | 3 | — | 0480-tools-1.js |
| addToolLine | 31978 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31992 | 1 | — | 0480-tools-1.js |
| itKindOf | 31997 | 15 | — | 0480-tools-1.js |
| itWork | 32012 | 4 | — | 0480-tools-1.js |
| itPreview | 32017 | 8 | — | 0480-tools-1.js |
| itCommit | 32026 | 8 | — | 0480-tools-1.js |
| updateItBand | 32037 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32053 | 3 | — | 0480-tools-1.js |
| useTool | 32056 | 11 | — | 0480-tools-1.js |
| toolRow | 32067 | 5 | — | 0480-tools-1.js |
| openTools | 32072 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32138 | 2 | — | 0480-tools-1.js |
| PV | 32141 | 23 | — | 0480-tools-1.js |
| PHYS | 32166 | 144 | — | 0480-tools-1.js |
| sigDigits | 32311 | 8 | — | 0480-tools-1.js |
| sigRound | 32321 | 13 | — | 0480-tools-1.js |
| unitShow | 32335 | 1 | — | 0480-tools-1.js |
| supNum | 32336 | 1 | — | 0480-tools-1.js |
| unitDim | 32339 | 8 | — | 0480-tools-1.js |
| physValue | 32349 | 14 | — | 0480-tools-1.js |
| physParse | 32364 | 6 | — | 0480-tools-1.js |
| physSolve | 32371 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32412 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32613 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32614 | 1 | — | 0480-tools-1.js |
| prRng | 32617 | 5 | — | 0480-tools-1.js |
| prGcd | 32622 | 1 | — | 0480-tools-1.js |
| prQ | 32623 | 1 | — | 0480-tools-1.js |
| prQtext | 32624 | 1 | — | 0480-tools-1.js |
| prPoly | 32627 | 9 | — | 0480-tools-1.js |
| prMake | 32637 | 75 | — | 0480-tools-1.js |
| prSteps | 32713 | 1 | — | 0480-tools-1.js |
| prAsk | 32714 | 6 | — | 0480-tools-1.js |
| prAnswer | 32721 | 8 | — | 0480-tools-1.js |
| prParts | 32730 | 7 | — | 0480-tools-1.js |
| prJudge | 32738 | 23 | — | 0480-tools-1.js |
| prHint | 32762 | 11 | — | 0480-tools-1.js |
| prRedo | 32773 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32774 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32775 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32779 | 2 | — | 0480-tools-1.js |
| prIsIT | 32781 | 1 | — | 0480-tools-1.js |
| prSub | 32782 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32783 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32784 | 76 | — | 0480-tools-1.js |
| prAskIT | 32860 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32886 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32898 | 18 | — | 0480-tools-1.js |
| prHintIT | 32917 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32945 | 32 | — | 0480-tools-1.js |
| itGoName | 33093 | 6 | — | 0490-tools-2.js |
| itGo | 33099 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33104 | 23 | — | 0490-tools-2.js |
| openITIndex | 33127 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33141 | 13 | — | 0490-tools-2.js |
| prPrint | 33154 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33164 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33274 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33358 | 1 | — | 0490-tools-2.js |
| cardOf | 33367 | 1 | — | 0490-tools-2.js |
| levelName | 33368 | 1 | — | 0490-tools-2.js |
| openLearn | 33369 | 30 | — | 0490-tools-2.js |
| cardGraph | 33400 | 34 | — | 0490-tools-2.js |
| cardExample | 33438 | 18 | — | 0490-tools-2.js |
| cardSection | 33456 | 1 | — | 0490-tools-2.js |
| symLearned | 33473 | 1 | — | 0490-tools-2.js |
| symDictInto | 33474 | 26 | — | 0490-tools-2.js |
| symExample | 33504 | 7 | — | 0490-tools-2.js |
| symSlider | 33512 | 25 | — | 0490-tools-2.js |
| openSymCard | 33538 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33565 | 33 | — | 0490-tools-2.js |
| openCard | 33599 | 34 | — | 0490-tools-2.js |
| autoArgs | 33634 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33644 | 27 | — | 0490-tools-2.js |
| keyWhere | 33675 | 8 | — | 0490-tools-2.js |
| howShown | 33683 | 1 | — | 0490-tools-2.js |
| howGo | 33684 | 1 | — | 0490-tools-2.js |
| howRow | 33685 | 9 | — | 0490-tools-2.js |
| cardForLine | 33695 | 24 | — | 0490-tools-2.js |
| cardKeys | 33720 | 1 | — | 0490-tools-2.js |
| cardHow | 33725 | 7 | — | 0490-tools-2.js |
| lsE | 33733 | 1 | — | 0490-tools-2.js |
| lsS | 33734 | 1 | — | 0490-tools-2.js |
| lessonFill | 33745 | 10 | — | 0490-tools-2.js |
| prHow | 33756 | 1 | — | 0490-tools-2.js |
| unitSheet | 33759 | 10 | — | 0490-tools-2.js |
| newestLine | 33772 | 1 | — | 0490-tools-2.js |
| openToolId | 33773 | 1 | — | 0490-tools-2.js |
| open3dTry | 33774 | 7 | — | 0490-tools-2.js |
| needLine | 33781 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33782 | 36 | — | 0490-tools-2.js |
| openAppCard | 33818 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33837 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33842 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33850 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33862 | 8 | — | 0500-lists.js |
| openLists | 33870 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33880 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33946 | 2 | — | 0510-result-actions.js |
| copyActs | 33948 | 1 | — | 0510-result-actions.js |
| valueSheet | 33949 | 6 | — | 0510-result-actions.js |
| resultSheet | 33963 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33976 | 7 | — | 0510-result-actions.js |
| keepResult | 33990 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34163 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34368 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34405 | 11 | — | 0520-settings.js |
| fitBar | 34422 | 8 | — | 0520-settings.js |
| fitEntry | 34440 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34456 | 10 | — | 0520-settings.js |
| precisionSheet | 34467 | 14 | — | 0520-settings.js |
| cycle | 34481 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34507 | 5 | — | 0530-about.js |
| shareApp | 34513 | 6 | — | 0530-about.js |
| sendFeedback | 34521 | 9 | — | 0530-about.js |
| openAbout | 34530 | 51 | — | 0530-about.js |
| loadLicenses | 34582 | 10 | — | 0530-about.js |
| openLicenses | 34592 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34622 | 1 | — | 0540-pro.js |
| proPrompt | 34628 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34665 | 5 | — | 0540-pro.js |
| openTerms | 34673 | 1 | — | 0540-pro.js |
| cautionLine | 34679 | 4 | — | 0540-pro.js |
| joinSentences | 34684 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34689 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34701 | 1 | — | 0540-pro.js |
| PRO_LINE | 34703 | 24 | — | 0540-pro.js |
| PRO_INFO | 34728 | 32 | — | 0540-pro.js |
| proFeatures | 34764 | 7 | — | 0540-pro.js |
| proIco | 34794 | 6 | — | 0540-pro.js |
| freeFeatures | 34801 | 6 | — | 0540-pro.js |
| openPro | 34807 | 7 | — | 0540-pro.js |
| proStrip | 34818 | 18 | — | 0540-pro.js |
| fillPro | 34836 | 78 | — | 0540-pro.js |
| buyPro | 34914 | 4 | — | 0540-pro.js |
| restorePro | 34918 | 5 | — | 0540-pro.js |
| proChanged | 34924 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34940 | 30 | — | 0550-export.js |
| plainNumber | 34975 | 4 | — | 0550-export.js |
| clearHistImport | 34987 | 4 | histImport | 0550-export.js |
| importHistory | 34991 | 6 | histImport | 0550-export.js |
| csvContext | 35012 | 6 | — | 0550-export.js |
| readContext | 35018 | 13 | — | 0550-export.js |
| mapSnapshot | 35031 | 1 | — | 0550-export.js |
| fitFormOk | 35036 | 1 | — | 0550-export.js |
| histArith | 35042 | 28 | — | 0550-export.js |
| histValueOk | 35070 | 1 | — | 0550-export.js |
| histDec | 35078 | 1 | — | 0550-export.js |
| histKindCell | 35086 | 1 | — | 0550-export.js |
| histValueCell | 35093 | 1 | — | 0550-export.js |
| histSolFits | 35096 | 9 | — | 0550-export.js |
| histValueFits | 35108 | 21 | — | 0550-export.js |
| histToolFromFile | 35133 | 15 | — | 0550-export.js |
| histKeyExpr | 35149 | 1 | — | 0550-export.js |
| histFromComma | 35151 | 7 | — | 0550-export.js |
| histFromFile | 35162 | 6 | — | 0550-export.js |
| histExprFromFile | 35171 | 4 | — | 0550-export.js |
| histMinute | 35177 | 1 | — | 0550-export.js |
| histFileSame | 35190 | 23 | — | 0550-export.js |
| histAnswerKey | 35216 | 6 | — | 0550-export.js |
| histSameLine | 35225 | 2 | — | 0550-export.js |
| renumberRead | 35231 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35246 | 6 | — | 0550-export.js |
| parseHistoryFile | 35253 | 91 | — | 0550-export.js |
| histCsvKey | 35369 | 1 | — | 0550-export.js |
| readHistoryFile | 35378 | 85 | histPinned | 0550-export.js |
| historyFileText | 35467 | 1 | — | 0550-export.js |
| exportHistory | 35470 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35501 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35506 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35514 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35524 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35530 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35539 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35557 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35587 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35610 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35617 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35652 | 7 | — | 0570-back-pause.js |
| resetKeys | 35663 | 5 | — | 0570-back-pause.js |
| resetSheet | 35668 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35693 | 12 | — | 0570-back-pause.js |
| undoReady | 35707 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35711 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35713 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35716 | 7 | — | 0570-back-pause.js |
| resetAll | 35723 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35753 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35762 | 23 | — | 0570-back-pause.js |
| defsOf | 35785 | 1 | — | 0570-back-pause.js |
| namesGone | 35787 | 10 | — | 0570-back-pause.js |
| putBackLater | 35800 | 7 | — | 0570-back-pause.js |
| lostSheet | 35809 | 10 | — | 0570-back-pause.js |
| resetUndo | 35819 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35880 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35889 | 4 | — | 0570-back-pause.js |
| plainObj | 35893 | 1 | — | 0570-back-pause.js |
| keptInner | 35895 | 1 | — | 0570-back-pause.js |
| nameOk | 35897 | 1 | — | 0570-back-pause.js |
| textOk | 35898 | 1 | — | 0570-back-pause.js |
| defVarOk | 35899 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35900 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35903 | 2 | — | 0570-back-pause.js |
| backupValue | 35906 | 57 | — | 0570-back-pause.js |
| backupCheck | 35966 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36015 | 4 | — | 0570-back-pause.js |
| utf8Size | 36040 | 10 | — | 0570-back-pause.js |
| megabytes | 36050 | 1 | — | 0570-back-pause.js |
| groupedInt | 36051 | 1 | — | 0570-back-pause.js |
| backupOver | 36053 | 35 | — | 0570-back-pause.js |
| backupData | 36089 | 24 | — | 0570-back-pause.js |
| backupExport | 36113 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36150 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36164 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36182 | 13 | — | 0570-back-pause.js |
| backupArrived | 36196 | 7 | — | 0570-back-pause.js |
| backupSheet | 36204 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36234 | 1 | — | 0570-back-pause.js |
| defineEach | 36236 | 12 | — | 0570-back-pause.js |
| backupApply | 36248 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36299 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36300 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36333 | 3 | — | 0580-boot.js |
| activeSkin | 36336 | 1 | — | 0580-boot.js |
| skinFace | 36338 | 6 | — | 0580-boot.js |
| openSettingAt | 36345 | 8 | — | 0580-boot.js |
| openThemes | 36354 | 5 | — | 0580-boot.js |
| closeSkinTip | 36364 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36365 | 21 | skinTip | 0580-boot.js |
| tellBars | 36389 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36399 | 7 | — | 0580-boot.js |
| addKeyHint | 36407 | 4 | — | 0580-boot.js |
| syncKeyHints | 36411 | 6 | — | 0580-boot.js |
| fitKeyHints | 36419 | 13 | — | 0580-boot.js |
| applyTheme | 36433 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36464 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36488 | 20 | — | 0580-boot.js |
| chooseLanguage | 36511 | 5 | — | 0580-boot.js |
| langAutoLabel | 36517 | 5 | — | 0580-boot.js |
| langAutoNote | 36522 | 1 | — | 0580-boot.js |
| setLanguage | 36523 | 25 | — | 0580-boot.js |
| boot | 36572 | 28 | — | 0580-boot.js |
| startupMark | 36605 | 8 | — | 0580-boot.js |
| startEngine | 36613 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
