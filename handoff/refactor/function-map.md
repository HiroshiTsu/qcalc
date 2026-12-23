# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,669、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22844 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30653 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29682 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24230 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5142 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22588 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27540 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25658 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34162 | 205 | settings | 0520-settings.js |
| openPlot | 13476 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16394 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24875 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21674 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32411 | 193 | tools | 0480-tools-1.js |
| openWhole | 8911 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18988 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31391 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20667 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19754 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16617 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21466 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29282 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11225 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25967 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32165 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17182 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16139 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15893 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14178 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21140 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1683 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2674 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27774 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1557 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10647 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1690 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2180 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2415 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26140 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8045 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2639 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26268 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29555 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1687 | 46 | 2 | keepLine, releaseKept |
| histSel | 1665 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1692 | 7 | 2 | liveCell, liveCellOff |
| page | 1974 | 7 | 2 | setPage, settingsChanged |
| sugData | 12301 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36297 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1665 | 4 | 2 | closeNews, showNews |
| memory | 1667 | 4 | 2 | memAdd, memOp |
| fromBand | 1693 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 535 | 3 | 2 | ansAgain, ansBack |
| committing | 5119 | 3 | 2 | commit, commitWork |
| stopping | 5119 | 3 | 2 | commit, commitWork |
| skinTip | 36362 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1665 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1692 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1763 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1691 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5119 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11760 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12301 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34983 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26984 | 4 | 1 | digitsMark |
| histReveal | 1696 | 3 | 1 | revealHistLine |
| pinch | 1823 | 3 | 1 | bindPinch |
| engineName | 34496 | 3 | 1 | startEngine |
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
| askEngine | 13724 | 4 | — | 0190-sliders.js |
| numValue | 13732 | 5 | — | 0190-sliders.js |
| exactText | 13738 | 4 | — | 0190-sliders.js |
| withoutC | 13745 | 8 | — | 0190-sliders.js |
| applyPending | 13754 | 45 | — | 0190-sliders.js |
| compute | 13799 | 98 | — | 0190-sliders.js |
| autoView | 13897 | 50 | — | 0190-sliders.js |
| ctlRoom | 13948 | 4 | — | 0190-sliders.js |
| withoutRoom | 13953 | 5 | — | 0190-sliders.js |
| gifRoom | 13959 | 5 | — | 0190-sliders.js |
| niceStep | 13964 | 6 | — | 0190-sliders.js |
| engineNum | 13971 | 3 | — | 0190-sliders.js |
| fmt | 13975 | 7 | — | 0190-sliders.js |
| gridValues | 13984 | 8 | — | 0190-sliders.js |
| viewOk | 13993 | 4 | — | 0190-sliders.js |
| draw | 13997 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14108 | 27 | — | 0190-sliders.js |
| shortValue | 14137 | 10 | — | 0190-sliders.js |
| zoom | 14147 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14178 | 134 | — | 0190-sliders.js |
| showPoint | 14312 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14338 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14386 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14387 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14392 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14408 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14412 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14413 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14428 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14457 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14467 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14488 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14540 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14551 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14562 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14573 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14584 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14609 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14624 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14645 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14659 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14678 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14698 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14711 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14740 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14745 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14768 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14787 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14810 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14816 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14824 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14843 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14874 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14886 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14899 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14901 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14906 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14912 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14913 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14915 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14923 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14941 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14968 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15036 | 62 | — | 0230-area.js |
| syncAreaBox | 15099 | 8 | — | 0230-area.js |
| setAreaOpen | 15109 | 11 | — | 0230-area.js |
| revToggled | 15122 | 11 | — | 0230-area.js |
| revFailed | 15141 | 6 | — | 0230-area.js |
| revLit | 15147 | 1 | — | 0230-area.js |
| revTo3d | 15148 | 25 | — | 0230-area.js |
| revHint | 15175 | 13 | — | 0230-area.js |
| revReady | 15190 | 7 | — | 0230-area.js |
| buildShapes | 15201 | 27 | — | 0230-area.js |
| buildShapes2d | 15228 | 1 | — | 0230-area.js |
| drawShape2d | 15231 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15242 | 23 | — | 0230-area.js |
| areaG | 15265 | 1 | — | 0230-area.js |
| areaTyped | 15269 | 1 | — | 0230-area.js |
| areaPairChanged | 15270 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15342 | 16 | — | 0230-area.js |
| findCrossings | 15362 | 34 | — | 0230-area.js |
| crossingsOver | 15399 | 12 | — | 0230-area.js |
| niceNumber | 15413 | 14 | — | 0230-area.js |
| short | 15427 | 1 | — | 0230-area.js |
| numberPart | 15429 | 4 | — | 0230-area.js |
| splitRoots | 15434 | 8 | — | 0230-area.js |
| computeArea | 15445 | 11 | — | 0230-area.js |
| areaKey | 15457 | 4 | — | 0230-area.js |
| showAreaMode | 15461 | 7 | — | 0230-area.js |
| setAreaMode | 15468 | 11 | — | 0230-area.js |
| revealArea | 15480 | 9 | — | 0230-area.js |
| computeAreaOnly | 15490 | 75 | — | 0230-area.js |
| seriesY | 15567 | 11 | — | 0230-area.js |
| drawArea | 15578 | 88 | — | 0230-area.js |
| fmtK | 15667 | 5 | — | 0230-area.js |
| revState | 15673 | 4 | — | 0230-area.js |
| revUndoable | 15677 | 12 | — | 0230-area.js |
| revRestore | 15689 | 7 | — | 0230-area.js |
| revOpen | 15697 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15716 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15717 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15719 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15724 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15736 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15739 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15753 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15787 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15794 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15802 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15822 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15832 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15836 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15891 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15893 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16031 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16058 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16139 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16283 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16315 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16328 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16344 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16345 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16347 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16359 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16372 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16379 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16383 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16394 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16600 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16617 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16783 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16801 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16804 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16828 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16848 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16855 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16880 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16893 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16959 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17073 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17108 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17121 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17151 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17173 | 1 | — | 0260-volume.js |
| shapeTo3d | 17175 | 7 | — | 0260-volume.js |
| buildVolume3d | 17182 | 143 | — | 0260-volume.js |
| volumeAuto | 17327 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17339 | 6 | — | 0260-volume.js |
| drawSphere | 17347 | 25 | — | 0260-volume.js |
| clearVolume | 17373 | 8 | — | 0260-volume.js |
| setVolumeShade | 17383 | 15 | — | 0260-volume.js |
| solidNow | 17406 | 7 | — | 0260-volume.js |
| showSolidValues | 17413 | 17 | — | 0260-volume.js |
| solidRefresh | 17431 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17436 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17443 | 30 | — | 0260-volume.js |
| volumeSetup | 17474 | 10 | — | 0260-volume.js |
| realRegion | 17494 | 10 | — | 0260-volume.js |
| findRealRegion | 17504 | 58 | — | 0260-volume.js |
| signChanges | 17563 | 9 | — | 0260-volume.js |
| polar | 17572 | 1 | — | 0260-volume.js |
| regionExpr | 17575 | 6 | — | 0260-volume.js |
| regionNumeric | 17583 | 10 | — | 0260-volume.js |
| regionDigits | 17594 | 1 | — | 0260-volume.js |
| regionExact | 17600 | 1 | — | 0260-volume.js |
| regionIntegral | 17603 | 9 | — | 0260-volume.js |
| aboutValue | 17613 | 1 | — | 0260-volume.js |
| computeVolume | 17616 | 32 | — | 0260-volume.js |
| encOffer | 17651 | 9 | — | 0260-volume.js |
| computeSurface | 17662 | 64 | — | 0260-volume.js |
| encD | 17749 | 1 | — | 0260-volume.js |
| encGrid | 17751 | 5 | — | 0260-volume.js |
| encParts | 17757 | 22 | — | 0260-volume.js |
| encEdge | 17781 | 14 | — | 0260-volume.js |
| nearSimples | 17796 | 12 | — | 0260-volume.js |
| nearSimple | 17808 | 1 | — | 0260-volume.js |
| shiftSq | 17810 | 1 | — | 0260-volume.js |
| encValues | 17812 | 1 | — | 0260-volume.js |
| encRound | 17814 | 39 | — | 0260-volume.js |
| encRect | 17855 | 33 | — | 0260-volume.js |
| encSum | 17890 | 28 | — | 0260-volume.js |
| encNumeric | 17920 | 6 | — | 0260-volume.js |
| encText | 17927 | 12 | — | 0260-volume.js |
| encExpr | 17941 | 13 | — | 0260-volume.js |
| encIntegral | 17956 | 20 | — | 0260-volume.js |
| encRegion | 17979 | 34 | — | 0260-volume.js |
| computeEnclosed | 18014 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18104 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18105 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18118 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18130 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18151 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18153 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18252 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18324 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18341 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18341 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18343 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18350 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18365 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18373 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18379 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18413 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18423 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18435 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18519 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18525 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18534 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18607 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18609 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18618 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18643 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18674 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18740 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18760 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18773 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18784 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18785 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18791 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18841 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18842 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18848 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18872 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18881 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18912 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18919 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18922 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18929 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18947 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18951 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18975 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18982 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18987 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18988 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19172 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19185 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19235 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19243 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19259 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19293 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19311 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19312 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19319 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19325 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19337 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19342 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19357 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19376 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19397 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19447 | 10 | — | 0290-3d-plot-1.js |
| labText | 19458 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19461 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19462 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19473 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19488 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19493 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19512 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19527 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19556 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19558 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19560 | 1 | — | 0290-3d-plot-1.js |
| digits | 19562 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19572 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19576 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19583 | 29 | — | 0290-3d-plot-1.js |
| digText | 19613 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19622 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19624 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19626 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19630 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19642 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19722 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19731 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19747 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19754 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19927 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19954 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19983 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20004 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20016 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20029 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20042 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20102 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20105 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20134 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20212 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20243 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20285 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20331 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20338 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20344 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20353 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20358 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20364 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20365 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20366 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20370 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20371 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20372 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20380 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20432 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20456 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20513 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20543 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20574 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20598 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20605 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20660 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20667 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20878 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20897 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20940 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20943 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20944 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20946 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20950 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20956 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21071 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21120 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21140 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21275 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21288 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21345 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21466 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21631 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21674 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21874 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21895 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21897 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21908 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21927 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21958 | 1 | — | 0310-3d-plot-3.js |
| pp | 21960 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21963 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21970 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21980 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21987 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22025 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22065 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22073 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22080 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22110 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22112 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22119 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22136 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22150 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22225 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22340 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22410 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22439 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22492 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22517 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22576 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22588 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22840 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22844 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23627 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23640 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23661 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23692 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23915 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23931 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23937 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23949 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23995 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24009 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24029 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24052 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24076 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24097 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24112 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24132 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24158 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24168 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24191 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24204 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24230 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24760 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24766 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24768 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24787 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24845 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24849 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24855 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24863 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24875 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25078 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25081 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25084 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25085 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25086 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25112 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25119 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25131 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25140 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25160 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25183 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25189 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25193 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25212 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25250 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25294 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25328 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25330 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25331 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25337 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25339 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25351 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25364 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25376 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25387 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25406 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25419 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25441 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25448 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25460 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25465 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25510 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25538 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25553 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25590 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25658 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25871 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25896 | 14 | — | 0380-user-definitions.js |
| noteNames | 25911 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25927 | 26 | — | 0380-user-definitions.js |
| renameDef | 25957 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25966 | 1 | — | 0380-user-definitions.js |
| openDefs | 25967 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26114 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26122 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26141 | 9 | — | 0390-exchange-rates.js |
| openRates | 26150 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26184 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26194 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26195 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26204 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26215 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26225 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26269 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26290 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26302 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26315 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26328 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26329 | 28 | — | 0400-history-search-selection.js |
| selKey | 26362 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26363 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26387 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26412 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26420 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26448 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26456 | 12 | — | 0400-history-search-selection.js |
| selMore | 26468 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26541 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26546 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26558 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26559 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26575 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26584 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26609 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26634 | 12 | — | 0410-memory-keys.js |
| showMemory | 26646 | 6 | — | 0410-memory-keys.js |
| memOp | 26658 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26675 | 3 | — | 0410-memory-keys.js |
| memAdd | 26678 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26729 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26746 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26756 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26762 | 5 | — | 0420-what-is-new.js |
| closeNews | 26769 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26770 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26815 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26838 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26839 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26842 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26853 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26855 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26884 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26894 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26899 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26908 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26958 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26960 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26976 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26985 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26994 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27012 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27034 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27052 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27061 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27078 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27087 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27096 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27106 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27117 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27141 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27162 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27163 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27177 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27183 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27189 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27204 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27308 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27315 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27343 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27349 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27358 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27365 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27374 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27379 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27384 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27385 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27386 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27395 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27400 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27411 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27418 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27442 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27445 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27462 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27493 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27500 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27503 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27506 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27510 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27521 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27540 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27759 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27777 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27779 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27787 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27790 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27799 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27806 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27813 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27841 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27842 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27846 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27858 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27872 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27934 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27967 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28056 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28069 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28102 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28165 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28167 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28203 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28236 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28249 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28255 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28259 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28263 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28324 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28334 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28344 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28447 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28522 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28572 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28645 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28685 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28690 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28696 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28754 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28761 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28763 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28791 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28837 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28852 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28856 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28862 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28868 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28914 | 1 | — | 0450-conversion.js |
| fuelFrom | 28915 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28918 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28937 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28939 | 5 | — | 0460-statistics-1.js |
| statNum | 28945 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28960 | 5 | — | 0460-statistics-1.js |
| statVal | 28969 | 4 | — | 0460-statistics-1.js |
| statPlain | 28981 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28992 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29004 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29016 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29029 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29036 | 4 | — | 0460-statistics-1.js |
| statMedian | 29046 | 1 | — | 0460-statistics-1.js |
| statSum | 29050 | 5 | — | 0460-statistics-1.js |
| statOne | 29056 | 17 | — | 0460-statistics-1.js |
| allSame | 29076 | 1 | — | 0460-statistics-1.js |
| statLine | 29079 | 17 | — | 0460-statistics-1.js |
| statR2 | 29098 | 10 | — | 0460-statistics-1.js |
| statModels | 29109 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29228 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29238 | 14 | — | 0460-statistics-1.js |
| slipKey | 29280 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29282 | 155 | — | 0460-statistics-1.js |
| importDecode | 29452 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29469 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29490 | 7 | — | 0460-statistics-1.js |
| importParse | 29498 | 33 | — | 0460-statistics-1.js |
| importFailText | 29531 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29542 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29557 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29632 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29656 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29662 | 2 | — | 0460-statistics-1.js |
| noteWord | 29666 | 1 | — | 0460-statistics-1.js |
| noteUses | 29668 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29682 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30358 | 9 | — | 0460-statistics-1.js |
| DISTS | 30368 | 7 | — | 0460-statistics-1.js |
| distCheck | 30377 | 7 | — | 0460-statistics-1.js |
| distPdf | 30385 | 14 | — | 0460-statistics-1.js |
| distMoments | 30420 | 7 | — | 0470-statistics-2.js |
| distRange | 30427 | 8 | — | 0470-statistics-2.js |
| distExpr | 30441 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30458 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30501 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30529 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30545 | 8 | — | 0470-statistics-2.js |
| tickNum | 30553 | 1 | — | 0470-statistics-2.js |
| binStep | 30557 | 10 | — | 0470-statistics-2.js |
| statPoly | 30568 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30589 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30591 | 1 | — | 0470-statistics-2.js |
| statsNow | 30597 | 1 | — | 0470-statistics-2.js |
| statsWith | 30604 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30616 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30639 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30653 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31391 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31776 | 1 | — | 0480-tools-1.js |
| toolMatches | 31777 | 6 | — | 0480-tools-1.js |
| toolTexts | 31788 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31801 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31810 | 4 | — | 0480-tools-1.js |
| toolMoment | 31819 | 1 | — | 0480-tools-1.js |
| toolCopy | 31820 | 1 | — | 0480-tools-1.js |
| toolKeep | 31821 | 1 | — | 0480-tools-1.js |
| toolMemo | 31823 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31824 | 1 | — | 0480-tools-1.js |
| itApi | 31825 | 8 | — | 0480-tools-1.js |
| loadCAD | 31834 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31840 | 4 | — | 0480-tools-1.js |
| cadApi | 31844 | 12 | — | 0480-tools-1.js |
| openCAD | 31856 | 4 | — | 0480-tools-1.js |
| pickCad | 31862 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31887 | 8 | — | 0480-tools-1.js |
| cadArrived | 31895 | 26 | — | 0480-tools-1.js |
| loadAR | 31922 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31925 | 4 | — | 0480-tools-1.js |
| arApi | 31931 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31938 | 3 | — | 0480-tools-1.js |
| loadTech | 31944 | 4 | — | 0480-tools-1.js |
| jsonOf | 31948 | 1 | — | 0480-tools-1.js |
| techApi | 31949 | 23 | — | 0480-tools-1.js |
| openTech | 31972 | 3 | — | 0480-tools-1.js |
| addToolLine | 31977 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31991 | 1 | — | 0480-tools-1.js |
| itKindOf | 31996 | 15 | — | 0480-tools-1.js |
| itWork | 32011 | 4 | — | 0480-tools-1.js |
| itPreview | 32016 | 8 | — | 0480-tools-1.js |
| itCommit | 32025 | 8 | — | 0480-tools-1.js |
| updateItBand | 32036 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32052 | 3 | — | 0480-tools-1.js |
| useTool | 32055 | 11 | — | 0480-tools-1.js |
| toolRow | 32066 | 5 | — | 0480-tools-1.js |
| openTools | 32071 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32137 | 2 | — | 0480-tools-1.js |
| PV | 32140 | 23 | — | 0480-tools-1.js |
| PHYS | 32165 | 144 | — | 0480-tools-1.js |
| sigDigits | 32310 | 8 | — | 0480-tools-1.js |
| sigRound | 32320 | 13 | — | 0480-tools-1.js |
| unitShow | 32334 | 1 | — | 0480-tools-1.js |
| supNum | 32335 | 1 | — | 0480-tools-1.js |
| unitDim | 32338 | 8 | — | 0480-tools-1.js |
| physValue | 32348 | 14 | — | 0480-tools-1.js |
| physParse | 32363 | 6 | — | 0480-tools-1.js |
| physSolve | 32370 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32411 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32612 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32613 | 1 | — | 0480-tools-1.js |
| prRng | 32616 | 5 | — | 0480-tools-1.js |
| prGcd | 32621 | 1 | — | 0480-tools-1.js |
| prQ | 32622 | 1 | — | 0480-tools-1.js |
| prQtext | 32623 | 1 | — | 0480-tools-1.js |
| prPoly | 32626 | 9 | — | 0480-tools-1.js |
| prMake | 32636 | 75 | — | 0480-tools-1.js |
| prSteps | 32712 | 1 | — | 0480-tools-1.js |
| prAsk | 32713 | 6 | — | 0480-tools-1.js |
| prAnswer | 32720 | 8 | — | 0480-tools-1.js |
| prParts | 32729 | 7 | — | 0480-tools-1.js |
| prJudge | 32737 | 23 | — | 0480-tools-1.js |
| prHint | 32761 | 11 | — | 0480-tools-1.js |
| prRedo | 32772 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32773 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32774 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32778 | 2 | — | 0480-tools-1.js |
| prIsIT | 32780 | 1 | — | 0480-tools-1.js |
| prSub | 32781 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32782 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32783 | 76 | — | 0480-tools-1.js |
| prAskIT | 32859 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32885 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32897 | 18 | — | 0480-tools-1.js |
| prHintIT | 32916 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32944 | 32 | — | 0480-tools-1.js |
| itGoName | 33092 | 6 | — | 0490-tools-2.js |
| itGo | 33098 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33103 | 23 | — | 0490-tools-2.js |
| openITIndex | 33126 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33140 | 13 | — | 0490-tools-2.js |
| prPrint | 33153 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33163 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33273 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33357 | 1 | — | 0490-tools-2.js |
| cardOf | 33366 | 1 | — | 0490-tools-2.js |
| levelName | 33367 | 1 | — | 0490-tools-2.js |
| openLearn | 33368 | 30 | — | 0490-tools-2.js |
| cardGraph | 33399 | 34 | — | 0490-tools-2.js |
| cardExample | 33437 | 18 | — | 0490-tools-2.js |
| cardSection | 33455 | 1 | — | 0490-tools-2.js |
| symLearned | 33472 | 1 | — | 0490-tools-2.js |
| symDictInto | 33473 | 26 | — | 0490-tools-2.js |
| symExample | 33503 | 7 | — | 0490-tools-2.js |
| symSlider | 33511 | 25 | — | 0490-tools-2.js |
| openSymCard | 33537 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33564 | 33 | — | 0490-tools-2.js |
| openCard | 33598 | 34 | — | 0490-tools-2.js |
| autoArgs | 33633 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33643 | 27 | — | 0490-tools-2.js |
| keyWhere | 33674 | 8 | — | 0490-tools-2.js |
| howShown | 33682 | 1 | — | 0490-tools-2.js |
| howGo | 33683 | 1 | — | 0490-tools-2.js |
| howRow | 33684 | 9 | — | 0490-tools-2.js |
| cardForLine | 33694 | 24 | — | 0490-tools-2.js |
| cardKeys | 33719 | 1 | — | 0490-tools-2.js |
| cardHow | 33724 | 7 | — | 0490-tools-2.js |
| lsE | 33732 | 1 | — | 0490-tools-2.js |
| lsS | 33733 | 1 | — | 0490-tools-2.js |
| lessonFill | 33744 | 10 | — | 0490-tools-2.js |
| prHow | 33755 | 1 | — | 0490-tools-2.js |
| unitSheet | 33758 | 10 | — | 0490-tools-2.js |
| newestLine | 33771 | 1 | — | 0490-tools-2.js |
| openToolId | 33772 | 1 | — | 0490-tools-2.js |
| open3dTry | 33773 | 7 | — | 0490-tools-2.js |
| needLine | 33780 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33781 | 36 | — | 0490-tools-2.js |
| openAppCard | 33817 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33836 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33841 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33849 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33861 | 8 | — | 0500-lists.js |
| openLists | 33869 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33879 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33945 | 2 | — | 0510-result-actions.js |
| copyActs | 33947 | 1 | — | 0510-result-actions.js |
| valueSheet | 33948 | 6 | — | 0510-result-actions.js |
| resultSheet | 33962 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33975 | 7 | — | 0510-result-actions.js |
| keepResult | 33989 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34162 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34367 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34404 | 11 | — | 0520-settings.js |
| fitBar | 34421 | 8 | — | 0520-settings.js |
| fitEntry | 34439 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34455 | 10 | — | 0520-settings.js |
| precisionSheet | 34466 | 14 | — | 0520-settings.js |
| cycle | 34480 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34506 | 5 | — | 0530-about.js |
| shareApp | 34512 | 6 | — | 0530-about.js |
| sendFeedback | 34520 | 9 | — | 0530-about.js |
| openAbout | 34529 | 51 | — | 0530-about.js |
| loadLicenses | 34581 | 10 | — | 0530-about.js |
| openLicenses | 34591 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34621 | 1 | — | 0540-pro.js |
| proPrompt | 34627 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34664 | 5 | — | 0540-pro.js |
| openTerms | 34672 | 1 | — | 0540-pro.js |
| cautionLine | 34678 | 4 | — | 0540-pro.js |
| joinSentences | 34683 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34688 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34700 | 1 | — | 0540-pro.js |
| PRO_LINE | 34702 | 24 | — | 0540-pro.js |
| PRO_INFO | 34727 | 32 | — | 0540-pro.js |
| proFeatures | 34763 | 7 | — | 0540-pro.js |
| proIco | 34793 | 6 | — | 0540-pro.js |
| freeFeatures | 34800 | 6 | — | 0540-pro.js |
| openPro | 34806 | 7 | — | 0540-pro.js |
| proStrip | 34817 | 18 | — | 0540-pro.js |
| fillPro | 34835 | 78 | — | 0540-pro.js |
| buyPro | 34913 | 4 | — | 0540-pro.js |
| restorePro | 34917 | 5 | — | 0540-pro.js |
| proChanged | 34923 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34939 | 30 | — | 0550-export.js |
| plainNumber | 34974 | 4 | — | 0550-export.js |
| clearHistImport | 34986 | 4 | histImport | 0550-export.js |
| importHistory | 34990 | 6 | histImport | 0550-export.js |
| csvContext | 35011 | 6 | — | 0550-export.js |
| readContext | 35017 | 13 | — | 0550-export.js |
| mapSnapshot | 35030 | 1 | — | 0550-export.js |
| fitFormOk | 35035 | 1 | — | 0550-export.js |
| histArith | 35041 | 28 | — | 0550-export.js |
| histValueOk | 35069 | 1 | — | 0550-export.js |
| histDec | 35077 | 1 | — | 0550-export.js |
| histKindCell | 35085 | 1 | — | 0550-export.js |
| histValueCell | 35092 | 1 | — | 0550-export.js |
| histSolFits | 35095 | 9 | — | 0550-export.js |
| histValueFits | 35107 | 21 | — | 0550-export.js |
| histToolFromFile | 35132 | 15 | — | 0550-export.js |
| histKeyExpr | 35148 | 1 | — | 0550-export.js |
| histFromComma | 35150 | 7 | — | 0550-export.js |
| histFromFile | 35161 | 6 | — | 0550-export.js |
| histExprFromFile | 35170 | 4 | — | 0550-export.js |
| histMinute | 35176 | 1 | — | 0550-export.js |
| histFileSame | 35189 | 23 | — | 0550-export.js |
| histAnswerKey | 35215 | 6 | — | 0550-export.js |
| histSameLine | 35224 | 2 | — | 0550-export.js |
| renumberRead | 35230 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35245 | 6 | — | 0550-export.js |
| parseHistoryFile | 35252 | 91 | — | 0550-export.js |
| histCsvKey | 35368 | 1 | — | 0550-export.js |
| readHistoryFile | 35377 | 85 | histPinned | 0550-export.js |
| historyFileText | 35466 | 1 | — | 0550-export.js |
| exportHistory | 35469 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35500 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35505 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35513 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35523 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35529 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35538 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35556 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35586 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35609 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35616 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35651 | 7 | — | 0570-back-pause.js |
| resetKeys | 35662 | 5 | — | 0570-back-pause.js |
| resetSheet | 35667 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35692 | 12 | — | 0570-back-pause.js |
| undoReady | 35706 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35710 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35712 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35715 | 7 | — | 0570-back-pause.js |
| resetAll | 35722 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35752 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35761 | 23 | — | 0570-back-pause.js |
| defsOf | 35784 | 1 | — | 0570-back-pause.js |
| namesGone | 35786 | 10 | — | 0570-back-pause.js |
| putBackLater | 35799 | 7 | — | 0570-back-pause.js |
| lostSheet | 35808 | 10 | — | 0570-back-pause.js |
| resetUndo | 35818 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35879 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35888 | 4 | — | 0570-back-pause.js |
| plainObj | 35892 | 1 | — | 0570-back-pause.js |
| keptInner | 35894 | 1 | — | 0570-back-pause.js |
| nameOk | 35896 | 1 | — | 0570-back-pause.js |
| textOk | 35897 | 1 | — | 0570-back-pause.js |
| defVarOk | 35898 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35899 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35902 | 2 | — | 0570-back-pause.js |
| backupValue | 35905 | 57 | — | 0570-back-pause.js |
| backupCheck | 35965 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36014 | 4 | — | 0570-back-pause.js |
| utf8Size | 36039 | 10 | — | 0570-back-pause.js |
| megabytes | 36049 | 1 | — | 0570-back-pause.js |
| groupedInt | 36050 | 1 | — | 0570-back-pause.js |
| backupOver | 36052 | 35 | — | 0570-back-pause.js |
| backupData | 36088 | 24 | — | 0570-back-pause.js |
| backupExport | 36112 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36149 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36163 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36181 | 13 | — | 0570-back-pause.js |
| backupArrived | 36195 | 7 | — | 0570-back-pause.js |
| backupSheet | 36203 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36233 | 1 | — | 0570-back-pause.js |
| defineEach | 36235 | 12 | — | 0570-back-pause.js |
| backupApply | 36247 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36298 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36299 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36332 | 3 | — | 0580-boot.js |
| activeSkin | 36335 | 1 | — | 0580-boot.js |
| skinFace | 36337 | 6 | — | 0580-boot.js |
| openSettingAt | 36344 | 8 | — | 0580-boot.js |
| openThemes | 36353 | 5 | — | 0580-boot.js |
| closeSkinTip | 36363 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36364 | 21 | skinTip | 0580-boot.js |
| tellBars | 36388 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36398 | 7 | — | 0580-boot.js |
| addKeyHint | 36406 | 4 | — | 0580-boot.js |
| syncKeyHints | 36410 | 6 | — | 0580-boot.js |
| fitKeyHints | 36418 | 13 | — | 0580-boot.js |
| applyTheme | 36432 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36463 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36487 | 20 | — | 0580-boot.js |
| chooseLanguage | 36510 | 5 | — | 0580-boot.js |
| langAutoLabel | 36516 | 5 | — | 0580-boot.js |
| langAutoNote | 36521 | 1 | — | 0580-boot.js |
| setLanguage | 36522 | 25 | — | 0580-boot.js |
| boot | 36571 | 28 | — | 0580-boot.js |
| startupMark | 36604 | 8 | — | 0580-boot.js |
| startEngine | 36612 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
