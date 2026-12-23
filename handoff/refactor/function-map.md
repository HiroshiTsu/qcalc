# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,675、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22847 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30656 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29685 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24233 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5142 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22591 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27543 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25661 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34168 | 205 | settings | 0520-settings.js |
| openPlot | 13480 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16398 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24878 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21677 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32414 | 193 | tools | 0480-tools-1.js |
| openWhole | 8913 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18991 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31394 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20670 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19757 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16621 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21469 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29285 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11227 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25970 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32168 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17186 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16143 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14182 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21143 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11389 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1683 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2674 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27777 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1557 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10649 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1690 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2180 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2415 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26143 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8047 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2639 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26271 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29558 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1687 | 46 | 2 | keepLine, releaseKept |
| histSel | 1665 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1692 | 7 | 2 | liveCell, liveCellOff |
| page | 1974 | 7 | 2 | setPage, settingsChanged |
| sugData | 12305 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36303 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1665 | 4 | 2 | closeNews, showNews |
| memory | 1667 | 4 | 2 | memAdd, memOp |
| fromBand | 1693 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 535 | 3 | 2 | ansAgain, ansBack |
| committing | 5119 | 3 | 2 | commit, commitWork |
| stopping | 5119 | 3 | 2 | commit, commitWork |
| skinTip | 36368 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1665 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1692 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1763 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1691 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5119 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11762 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12305 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34989 | 1 | 2 | clearHistImport, importHistory |
| S | 802 | 81 | 1 | openSettings |
| NF | 873 | 45 | 1 | applyNumFmt |
| commaMode | 873 | 35 | 1 | applyNumFmt |
| engineReady | 3234 | 11 | 1 | startEngine |
| ansNos | 1574 | 8 | 1 | setAnsNos |
| PRO | 1124 | 6 | 1 | proChanged |
| keysFolded | 2224 | 6 | 1 | foldKeys |
| dualKeys | 2180 | 5 | 1 | applyDualKeys |
| histTouching | 1706 | 4 | 1 | histTouchEnd |
| rpnKeys | 2133 | 4 | 1 | buildKeypad |
| digitsSeen | 26987 | 4 | 1 | digitsMark |
| histReveal | 1696 | 3 | 1 | revealHistLine |
| pinch | 1823 | 3 | 1 | bindPinch |
| engineName | 34502 | 3 | 1 | startEngine |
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
| sureZeros | 7529 | 11 | — | 0120-giac-3.js |
| halfUlp | 7541 | 6 | — | 0120-giac-3.js |
| keptValue | 7554 | 7 | — | 0120-giac-3.js |
| applyUnc | 7563 | 12 | — | 0120-giac-3.js |
| settlePM | 7579 | 1 | — | 0120-giac-3.js |
| settleUnc | 7584 | 22 | — | 0120-giac-3.js |
| pmRight | 7623 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7624 | 1 | — | 0120-giac-3.js |
| lossKind | 7625 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7640 | 1 | — | 0120-giac-3.js |
| lossFound | 7643 | 17 | — | 0120-giac-3.js |
| settleLoss | 7662 | 31 | — | 0120-giac-3.js |
| lossPreview | 7695 | 6 | — | 0120-giac-3.js |
| decParts | 7703 | 6 | — | 0120-giac-3.js |
| sigDigits | 7710 | 1 | — | 0120-giac-3.js |
| roundSig | 7712 | 12 | — | 0120-giac-3.js |
| decAgree | 7725 | 7 | — | 0120-giac-3.js |
| curPrecision | 7733 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7737 | 1 | — | 0120-giac-3.js |
| ansBack | 7753 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7771 | 1 | — | 0120-giac-3.js |
| bigGet | 7777 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7780 | 1 | — | 0120-giac-3.js |
| bigTried | 7781 | 1 | — | 0120-giac-3.js |
| hpGet | 7782 | 1 | — | 0120-giac-3.js |
| selUnc | 7786 | 5 | — | 0120-giac-3.js |
| lineUsable | 7792 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7794 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7798 | 5 | — | 0120-giac-3.js |
| refApprox | 7804 | 12 | — | 0120-giac-3.js |
| refineRefs | 7820 | 31 | — | 0120-giac-3.js |
| askExact | 7857 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7865 | 10 | — | 0120-giac-3.js |
| knowSure | 7877 | 26 | — | 0120-giac-3.js |
| sureRefs | 7904 | 1 | — | 0120-giac-3.js |
| lineAgain | 7910 | 1 | — | 0120-giac-3.js |
| bigExact | 7911 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7953 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7965 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7971 | 4 | — | 0120-giac-3.js |
| insertResult | 7976 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8014 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8023 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8025 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8031 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8032 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8040 | 1 | — | 0120-giac-3.js |
| renderHistory | 8048 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8087 | 4 | — | 0120-giac-3.js |
| drawOlder | 8091 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8106 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8110 | 12 | — | 0120-giac-3.js |
| historyItem | 8123 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8186 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8212 | 16 | — | 0120-giac-3.js |
| oneItems | 8234 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8235 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8236 | 11 | — | 0120-giac-3.js |
| oneLines | 8247 | 14 | — | 0120-giac-3.js |
| edgeFade | 8263 | 6 | — | 0120-giac-3.js |
| fadeSel | 8273 | 1 | — | 0120-giac-3.js |
| fadesIn | 8274 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8287 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8296 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8322 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8373 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8374 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8382 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8416 | 92 | — | 0120-giac-3.js |
| functionOfX | 8511 | 8 | — | 0120-giac-3.js |
| outerParens | 8520 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8539 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8598 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8608 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8618 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8631 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8635 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8647 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8660 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8663 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8683 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8689 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8690 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8697 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8726 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8727 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8731 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8751 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8866 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8913 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9102 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9167 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9199 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9220 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10334 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10348 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10357 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10358 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10375 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10379 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10380 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10392 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10403 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10465 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10504 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10633 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10675 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10682 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10683 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10695 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10696 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10697 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10698 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10704 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10730 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10738 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10804 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10846 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10855 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10864 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10873 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10883 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10897 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10913 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10918 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10930 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10931 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10933 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10936 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10943 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10955 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10956 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10958 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10967 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10982 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10993 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10994 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11011 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11027 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11042 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11056 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11057 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11059 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11107 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11125 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11133 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11154 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11155 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11166 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11179 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11213 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11227 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11381 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11390 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11408 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11417 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11438 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11444 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11465 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11471 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11481 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11496 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11528 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11533 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11572 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11601 | 17 | — | 0150-a-line-of-the.js |
| panel | 11620 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11665 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11734 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11742 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11763 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11768 | 14 | — | 0160-examples.js |
| runStarter | 11782 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11792 | 1 | — | 0160-examples.js |
| useExample | 11934 | 5 | — | 0160-examples.js |
| openExamples | 11939 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11973 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12008 | 7 | — | 0170-catalogs.js |
| catName | 12052 | 1 | — | 0170-catalogs.js |
| openCatalog | 12171 | 73 | — | 0170-catalogs.js |
| catalogRow | 12244 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12278 | 11 | — | 0170-catalogs.js |
| useItem | 12289 | 5 | — | 0170-catalogs.js |
| unitText | 12331 | 5 | — | 0170-catalogs.js |
| loadSugData | 12336 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12343 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12371 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12387 | 15 | — | 0170-catalogs.js |
| unitsIn | 12404 | 14 | — | 0170-catalogs.js |
| unitNote | 12418 | 1 | — | 0170-catalogs.js |
| conversionChips | 12453 | 13 | — | 0170-catalogs.js |
| nameChips | 12468 | 40 | — | 0170-catalogs.js |
| unitCategory | 12509 | 4 | — | 0170-catalogs.js |
| showSuggest | 12513 | 11 | — | 0170-catalogs.js |
| applySuggest | 12525 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12546 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12588 | 62 | — | 0170-catalogs.js |
| argContext | 12655 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12673 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12709 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12737 | 1 | — | 0180-plot.js |
| topParts | 12739 | 12 | — | 0180-plot.js |
| topEquals | 12752 | 9 | — | 0180-plot.js |
| lineItems | 12764 | 28 | — | 0180-plot.js |
| equal2dKey | 12796 | 1 | — | 0180-plot.js |
| equal2dFor | 12797 | 9 | — | 0180-plot.js |
| plotItems | 12806 | 7 | — | 0180-plot.js |
| itemDefines | 12816 | 1 | — | 0180-plot.js |
| boxKind | 12830 | 1 | — | 0180-plot.js |
| tRange | 12832 | 1 | — | 0180-plot.js |
| sampleCurve | 12834 | 27 | — | 0180-plot.js |
| marchCells | 12863 | 48 | — | 0180-plot.js |
| gridAxis | 12911 | 1 | — | 0180-plot.js |
| computeImplicit | 12913 | 50 | — | 0180-plot.js |
| implicitWindow | 12964 | 8 | — | 0180-plot.js |
| shownExpr | 12975 | 1 | — | 0180-plot.js |
| setItems | 12976 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13016 | 1 | — | 0190-sliders.js |
| sliderLetters | 13018 | 10 | — | 0190-sliders.js |
| withSliders | 13029 | 7 | — | 0190-sliders.js |
| sliderOf | 13039 | 9 | — | 0190-sliders.js |
| sliderSet | 13048 | 5 | — | 0190-sliders.js |
| sliderValues | 13053 | 5 | — | 0190-sliders.js |
| sliderShown | 13058 | 1 | — | 0190-sliders.js |
| sliderBox | 13061 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13187 | 22 | — | 0190-sliders.js |
| sliderGif | 13211 | 39 | — | 0190-sliders.js |
| frameWithBand | 13251 | 12 | — | 0190-sliders.js |
| closedCurve | 13265 | 6 | — | 0190-sliders.js |
| selfCrossings | 13277 | 35 | — | 0190-sliders.js |
| crossesItself | 13312 | 38 | — | 0190-sliders.js |
| overlapShare | 13353 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13389 | 1 | — | 0190-sliders.js |
| curveValue | 13390 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13406 | 23 | — | 0190-sliders.js |
| computeCurves | 13429 | 12 | — | 0190-sliders.js |
| curvesBox | 13442 | 8 | — | 0190-sliders.js |
| drawCurves | 13450 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13470 | 10 | — | 0190-sliders.js |
| openPlot | 13480 | 204 | — | 0190-sliders.js |
| openPlotWith | 13692 | 30 | — | 0190-sliders.js |
| askEngine | 13728 | 4 | — | 0190-sliders.js |
| numValue | 13736 | 5 | — | 0190-sliders.js |
| exactText | 13742 | 4 | — | 0190-sliders.js |
| withoutC | 13749 | 8 | — | 0190-sliders.js |
| applyPending | 13758 | 45 | — | 0190-sliders.js |
| compute | 13803 | 98 | — | 0190-sliders.js |
| autoView | 13901 | 50 | — | 0190-sliders.js |
| ctlRoom | 13952 | 4 | — | 0190-sliders.js |
| withoutRoom | 13957 | 5 | — | 0190-sliders.js |
| gifRoom | 13963 | 5 | — | 0190-sliders.js |
| niceStep | 13968 | 6 | — | 0190-sliders.js |
| engineNum | 13975 | 3 | — | 0190-sliders.js |
| fmt | 13979 | 7 | — | 0190-sliders.js |
| gridValues | 13988 | 8 | — | 0190-sliders.js |
| viewOk | 13997 | 4 | — | 0190-sliders.js |
| draw | 14001 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14112 | 27 | — | 0190-sliders.js |
| shortValue | 14141 | 10 | — | 0190-sliders.js |
| zoom | 14151 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14182 | 134 | — | 0190-sliders.js |
| showPoint | 14316 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14342 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14390 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14391 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14396 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14412 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14416 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14417 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14432 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14461 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14471 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14492 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14551 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14555 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14566 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14577 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14588 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14613 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14628 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14649 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14682 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14702 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14715 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14742 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14744 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14749 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14772 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14791 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14814 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14820 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14828 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14847 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14878 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14890 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14903 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14905 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14910 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14917 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14919 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14920 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14927 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14945 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14972 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15040 | 62 | — | 0230-area.js |
| syncAreaBox | 15103 | 8 | — | 0230-area.js |
| setAreaOpen | 15113 | 11 | — | 0230-area.js |
| revToggled | 15126 | 11 | — | 0230-area.js |
| revFailed | 15145 | 6 | — | 0230-area.js |
| revLit | 15151 | 1 | — | 0230-area.js |
| revTo3d | 15152 | 25 | — | 0230-area.js |
| revHint | 15179 | 13 | — | 0230-area.js |
| revReady | 15194 | 7 | — | 0230-area.js |
| buildShapes | 15205 | 27 | — | 0230-area.js |
| buildShapes2d | 15232 | 1 | — | 0230-area.js |
| drawShape2d | 15235 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15246 | 23 | — | 0230-area.js |
| areaG | 15269 | 1 | — | 0230-area.js |
| areaTyped | 15273 | 1 | — | 0230-area.js |
| areaPairChanged | 15274 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15346 | 16 | — | 0230-area.js |
| findCrossings | 15366 | 34 | — | 0230-area.js |
| crossingsOver | 15403 | 12 | — | 0230-area.js |
| niceNumber | 15417 | 14 | — | 0230-area.js |
| short | 15431 | 1 | — | 0230-area.js |
| numberPart | 15433 | 4 | — | 0230-area.js |
| splitRoots | 15438 | 8 | — | 0230-area.js |
| computeArea | 15449 | 11 | — | 0230-area.js |
| areaKey | 15461 | 4 | — | 0230-area.js |
| showAreaMode | 15465 | 7 | — | 0230-area.js |
| setAreaMode | 15472 | 11 | — | 0230-area.js |
| revealArea | 15484 | 9 | — | 0230-area.js |
| computeAreaOnly | 15494 | 75 | — | 0230-area.js |
| seriesY | 15571 | 11 | — | 0230-area.js |
| drawArea | 15582 | 88 | — | 0230-area.js |
| fmtK | 15671 | 5 | — | 0230-area.js |
| revState | 15677 | 4 | — | 0230-area.js |
| revUndoable | 15681 | 12 | — | 0230-area.js |
| revRestore | 15693 | 7 | — | 0230-area.js |
| revOpen | 15701 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15720 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15721 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15723 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15728 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15740 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15743 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15757 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15791 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15798 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15806 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15826 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15836 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15840 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15895 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15897 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16035 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16062 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16143 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16287 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16319 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16332 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16348 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16349 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16351 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16363 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16376 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16383 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16387 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16398 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16604 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16621 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16787 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16805 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16808 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16832 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16852 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16859 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16884 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16897 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16963 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17077 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17112 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17125 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17155 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17177 | 1 | — | 0260-volume.js |
| shapeTo3d | 17179 | 7 | — | 0260-volume.js |
| buildVolume3d | 17186 | 143 | — | 0260-volume.js |
| volumeAuto | 17331 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17343 | 6 | — | 0260-volume.js |
| drawSphere | 17351 | 25 | — | 0260-volume.js |
| clearVolume | 17377 | 8 | — | 0260-volume.js |
| setVolumeShade | 17387 | 15 | — | 0260-volume.js |
| solidNow | 17410 | 7 | — | 0260-volume.js |
| showSolidValues | 17417 | 17 | — | 0260-volume.js |
| solidRefresh | 17435 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17440 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17447 | 30 | — | 0260-volume.js |
| volumeSetup | 17478 | 10 | — | 0260-volume.js |
| realRegion | 17498 | 10 | — | 0260-volume.js |
| findRealRegion | 17508 | 58 | — | 0260-volume.js |
| signChanges | 17567 | 9 | — | 0260-volume.js |
| polar | 17576 | 1 | — | 0260-volume.js |
| regionExpr | 17579 | 6 | — | 0260-volume.js |
| regionNumeric | 17587 | 10 | — | 0260-volume.js |
| regionDigits | 17598 | 1 | — | 0260-volume.js |
| regionExact | 17604 | 1 | — | 0260-volume.js |
| regionIntegral | 17607 | 9 | — | 0260-volume.js |
| aboutValue | 17617 | 1 | — | 0260-volume.js |
| computeVolume | 17620 | 32 | — | 0260-volume.js |
| encOffer | 17655 | 9 | — | 0260-volume.js |
| computeSurface | 17666 | 64 | — | 0260-volume.js |
| encD | 17753 | 1 | — | 0260-volume.js |
| encGrid | 17755 | 5 | — | 0260-volume.js |
| encParts | 17761 | 22 | — | 0260-volume.js |
| encEdge | 17785 | 14 | — | 0260-volume.js |
| nearSimples | 17800 | 12 | — | 0260-volume.js |
| nearSimple | 17812 | 1 | — | 0260-volume.js |
| shiftSq | 17814 | 1 | — | 0260-volume.js |
| encValues | 17816 | 1 | — | 0260-volume.js |
| encRound | 17818 | 39 | — | 0260-volume.js |
| encRect | 17859 | 33 | — | 0260-volume.js |
| encSum | 17894 | 28 | — | 0260-volume.js |
| encNumeric | 17924 | 6 | — | 0260-volume.js |
| encText | 17931 | 12 | — | 0260-volume.js |
| encExpr | 17945 | 13 | — | 0260-volume.js |
| encIntegral | 17960 | 20 | — | 0260-volume.js |
| encRegion | 17983 | 34 | — | 0260-volume.js |
| computeEnclosed | 18018 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18109 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18122 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18134 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18155 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18157 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18256 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18328 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18345 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18347 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18354 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18369 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18377 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18383 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18417 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18427 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18439 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18523 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18529 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18538 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18610 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18612 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18621 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18646 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18677 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18743 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18763 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18776 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18787 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18788 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18794 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18844 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18845 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18851 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18875 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18884 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18915 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18922 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18925 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18932 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18950 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18954 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18978 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18985 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18990 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18991 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19175 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19188 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19238 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19246 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19262 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19296 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19314 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19315 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19322 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19328 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19340 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19345 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19360 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19379 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19400 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19450 | 10 | — | 0290-3d-plot-1.js |
| labText | 19461 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19464 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19465 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19476 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19491 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19496 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19515 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19530 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19559 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19561 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19563 | 1 | — | 0290-3d-plot-1.js |
| digits | 19565 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19575 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19579 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19586 | 29 | — | 0290-3d-plot-1.js |
| digText | 19616 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19625 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19627 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19629 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19633 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19645 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19725 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19734 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19750 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19757 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19930 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19957 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19986 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20007 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20019 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20032 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20045 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20105 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20108 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20137 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20215 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20246 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20288 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20334 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20341 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20347 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20356 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20361 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20367 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20368 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20369 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20373 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20374 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20375 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20383 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20435 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20459 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20516 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20546 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20577 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20601 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20608 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20663 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20670 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20881 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20900 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20943 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20946 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20947 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20949 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20953 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20959 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21074 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21123 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21143 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21278 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21291 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21348 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21469 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21634 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21677 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21877 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21898 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21900 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21911 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21930 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21961 | 1 | — | 0310-3d-plot-3.js |
| pp | 21963 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21966 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21973 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21983 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21990 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22028 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22068 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22076 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22083 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22113 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22115 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22122 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22139 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22153 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22228 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22343 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22413 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22442 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22495 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22520 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22579 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22591 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22843 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22847 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23630 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23643 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23664 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23695 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23915 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23916 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23918 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23934 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23940 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23951 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23952 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23965 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23998 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24012 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24032 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24055 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24079 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24100 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24115 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24135 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24161 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24171 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24194 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24207 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24233 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24763 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24769 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24771 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24790 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24848 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24852 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24858 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24866 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24878 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25081 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25084 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25087 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25088 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25089 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25115 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25122 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25134 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25143 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25163 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25186 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25192 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25196 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25215 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25253 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25297 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25333 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25334 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25340 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25342 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25354 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25367 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25379 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25390 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25409 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25422 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25444 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25451 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25463 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25468 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25513 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25541 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25556 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25593 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25661 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25874 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25899 | 14 | — | 0380-user-definitions.js |
| noteNames | 25914 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25930 | 26 | — | 0380-user-definitions.js |
| renameDef | 25960 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25969 | 1 | — | 0380-user-definitions.js |
| openDefs | 25970 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26117 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26125 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26144 | 9 | — | 0390-exchange-rates.js |
| openRates | 26153 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26187 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26197 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26198 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26207 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26218 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26228 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26272 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26293 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26305 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26318 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26331 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26332 | 28 | — | 0400-history-search-selection.js |
| selKey | 26365 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26366 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26390 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26415 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26423 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26451 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26459 | 12 | — | 0400-history-search-selection.js |
| selMore | 26471 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26544 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26549 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26561 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26562 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26578 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26587 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26612 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26637 | 12 | — | 0410-memory-keys.js |
| showMemory | 26649 | 6 | — | 0410-memory-keys.js |
| memOp | 26661 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26678 | 3 | — | 0410-memory-keys.js |
| memAdd | 26681 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26732 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26749 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26759 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26765 | 5 | — | 0420-what-is-new.js |
| closeNews | 26772 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26773 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26818 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26841 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26842 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26845 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26858 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26887 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26897 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26902 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26911 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26961 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26963 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26979 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26988 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26997 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27015 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27037 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27055 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27064 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27084 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27099 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27109 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27120 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27144 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27165 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27166 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27180 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27192 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27207 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27311 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27318 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27346 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27352 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27361 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27368 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27377 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27382 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27387 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27388 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27389 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27398 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27403 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27414 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27421 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27445 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27448 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27465 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27496 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27503 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27506 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27509 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27513 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27524 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27543 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27762 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27780 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27782 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27790 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27793 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27802 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27809 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27816 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27844 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27845 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27849 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27861 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27875 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27937 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27970 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28059 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28072 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28105 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28168 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28170 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28206 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28239 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28252 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28266 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28327 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28337 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28347 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28450 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28525 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28575 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28648 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28688 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28693 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28699 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28757 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28766 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28787 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28794 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28840 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28855 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28859 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28865 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28871 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28917 | 1 | — | 0450-conversion.js |
| fuelFrom | 28918 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28921 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28940 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28942 | 5 | — | 0460-statistics-1.js |
| statNum | 28948 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28963 | 5 | — | 0460-statistics-1.js |
| statVal | 28972 | 4 | — | 0460-statistics-1.js |
| statPlain | 28984 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28995 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29007 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29019 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29032 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29039 | 4 | — | 0460-statistics-1.js |
| statMedian | 29049 | 1 | — | 0460-statistics-1.js |
| statSum | 29053 | 5 | — | 0460-statistics-1.js |
| statOne | 29059 | 17 | — | 0460-statistics-1.js |
| allSame | 29079 | 1 | — | 0460-statistics-1.js |
| statLine | 29082 | 17 | — | 0460-statistics-1.js |
| statR2 | 29101 | 10 | — | 0460-statistics-1.js |
| statModels | 29112 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29231 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29241 | 14 | — | 0460-statistics-1.js |
| slipKey | 29283 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29285 | 155 | — | 0460-statistics-1.js |
| importDecode | 29455 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29472 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29493 | 7 | — | 0460-statistics-1.js |
| importParse | 29501 | 33 | — | 0460-statistics-1.js |
| importFailText | 29534 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29545 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29560 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29635 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29659 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29665 | 2 | — | 0460-statistics-1.js |
| noteWord | 29669 | 1 | — | 0460-statistics-1.js |
| noteUses | 29671 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29685 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30361 | 9 | — | 0460-statistics-1.js |
| DISTS | 30371 | 7 | — | 0460-statistics-1.js |
| distCheck | 30380 | 7 | — | 0460-statistics-1.js |
| distPdf | 30388 | 14 | — | 0460-statistics-1.js |
| distMoments | 30423 | 7 | — | 0470-statistics-2.js |
| distRange | 30430 | 8 | — | 0470-statistics-2.js |
| distExpr | 30444 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30461 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30504 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30532 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30548 | 8 | — | 0470-statistics-2.js |
| tickNum | 30556 | 1 | — | 0470-statistics-2.js |
| binStep | 30560 | 10 | — | 0470-statistics-2.js |
| statPoly | 30571 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30592 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30594 | 1 | — | 0470-statistics-2.js |
| statsNow | 30600 | 1 | — | 0470-statistics-2.js |
| statsWith | 30607 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30619 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30642 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30656 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31394 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31779 | 1 | — | 0480-tools-1.js |
| toolMatches | 31780 | 6 | — | 0480-tools-1.js |
| toolTexts | 31791 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31804 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31813 | 4 | — | 0480-tools-1.js |
| toolMoment | 31822 | 1 | — | 0480-tools-1.js |
| toolCopy | 31823 | 1 | — | 0480-tools-1.js |
| toolKeep | 31824 | 1 | — | 0480-tools-1.js |
| toolMemo | 31826 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31827 | 1 | — | 0480-tools-1.js |
| itApi | 31828 | 8 | — | 0480-tools-1.js |
| loadCAD | 31837 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31843 | 4 | — | 0480-tools-1.js |
| cadApi | 31847 | 12 | — | 0480-tools-1.js |
| openCAD | 31859 | 4 | — | 0480-tools-1.js |
| pickCad | 31865 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31890 | 8 | — | 0480-tools-1.js |
| cadArrived | 31898 | 26 | — | 0480-tools-1.js |
| loadAR | 31925 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31928 | 4 | — | 0480-tools-1.js |
| arApi | 31934 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31941 | 3 | — | 0480-tools-1.js |
| loadTech | 31947 | 4 | — | 0480-tools-1.js |
| jsonOf | 31951 | 1 | — | 0480-tools-1.js |
| techApi | 31952 | 23 | — | 0480-tools-1.js |
| openTech | 31975 | 3 | — | 0480-tools-1.js |
| addToolLine | 31980 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31994 | 1 | — | 0480-tools-1.js |
| itKindOf | 31999 | 15 | — | 0480-tools-1.js |
| itWork | 32014 | 4 | — | 0480-tools-1.js |
| itPreview | 32019 | 8 | — | 0480-tools-1.js |
| itCommit | 32028 | 8 | — | 0480-tools-1.js |
| updateItBand | 32039 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32055 | 3 | — | 0480-tools-1.js |
| useTool | 32058 | 11 | — | 0480-tools-1.js |
| toolRow | 32069 | 5 | — | 0480-tools-1.js |
| openTools | 32074 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32140 | 2 | — | 0480-tools-1.js |
| PV | 32143 | 23 | — | 0480-tools-1.js |
| PHYS | 32168 | 144 | — | 0480-tools-1.js |
| sigDigits | 32313 | 8 | — | 0480-tools-1.js |
| sigRound | 32323 | 13 | — | 0480-tools-1.js |
| unitShow | 32337 | 1 | — | 0480-tools-1.js |
| supNum | 32338 | 1 | — | 0480-tools-1.js |
| unitDim | 32341 | 8 | — | 0480-tools-1.js |
| physValue | 32351 | 14 | — | 0480-tools-1.js |
| physParse | 32366 | 6 | — | 0480-tools-1.js |
| physSolve | 32373 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32414 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32615 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32616 | 1 | — | 0480-tools-1.js |
| prRng | 32619 | 5 | — | 0480-tools-1.js |
| prGcd | 32624 | 1 | — | 0480-tools-1.js |
| prQ | 32625 | 1 | — | 0480-tools-1.js |
| prQtext | 32626 | 1 | — | 0480-tools-1.js |
| prPoly | 32629 | 9 | — | 0480-tools-1.js |
| prMake | 32639 | 75 | — | 0480-tools-1.js |
| prSteps | 32715 | 1 | — | 0480-tools-1.js |
| prAsk | 32716 | 6 | — | 0480-tools-1.js |
| prAnswer | 32723 | 8 | — | 0480-tools-1.js |
| prParts | 32732 | 7 | — | 0480-tools-1.js |
| prJudge | 32740 | 23 | — | 0480-tools-1.js |
| prHint | 32764 | 11 | — | 0480-tools-1.js |
| prRedo | 32775 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32776 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32777 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32781 | 2 | — | 0480-tools-1.js |
| prIsIT | 32783 | 1 | — | 0480-tools-1.js |
| prSub | 32784 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32785 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32786 | 76 | — | 0480-tools-1.js |
| prAskIT | 32862 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32888 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32900 | 18 | — | 0480-tools-1.js |
| prHintIT | 32919 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32947 | 32 | — | 0480-tools-1.js |
| itGoName | 33095 | 6 | — | 0490-tools-2.js |
| itGo | 33101 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33106 | 23 | — | 0490-tools-2.js |
| openITIndex | 33129 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33143 | 13 | — | 0490-tools-2.js |
| prPrint | 33156 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33166 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33276 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33360 | 1 | — | 0490-tools-2.js |
| cardOf | 33369 | 1 | — | 0490-tools-2.js |
| levelName | 33370 | 1 | — | 0490-tools-2.js |
| openLearn | 33371 | 30 | — | 0490-tools-2.js |
| cardGraph | 33402 | 34 | — | 0490-tools-2.js |
| cardExample | 33440 | 18 | — | 0490-tools-2.js |
| cardSection | 33458 | 1 | — | 0490-tools-2.js |
| symLearned | 33475 | 1 | — | 0490-tools-2.js |
| symDictInto | 33476 | 26 | — | 0490-tools-2.js |
| symExample | 33506 | 7 | — | 0490-tools-2.js |
| symSlider | 33514 | 25 | — | 0490-tools-2.js |
| openSymCard | 33540 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33567 | 33 | — | 0490-tools-2.js |
| openCard | 33601 | 34 | — | 0490-tools-2.js |
| autoArgs | 33636 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33646 | 27 | — | 0490-tools-2.js |
| keyWhere | 33677 | 8 | — | 0490-tools-2.js |
| howShown | 33685 | 1 | — | 0490-tools-2.js |
| howGo | 33686 | 1 | — | 0490-tools-2.js |
| howRow | 33687 | 9 | — | 0490-tools-2.js |
| cardForLine | 33697 | 24 | — | 0490-tools-2.js |
| cardKeys | 33722 | 1 | — | 0490-tools-2.js |
| cardHow | 33727 | 7 | — | 0490-tools-2.js |
| lsE | 33735 | 1 | — | 0490-tools-2.js |
| lsS | 33736 | 1 | — | 0490-tools-2.js |
| ownText | 33738 | 1 | — | 0490-tools-2.js |
| lessonFill | 33749 | 10 | — | 0490-tools-2.js |
| prHow | 33761 | 1 | — | 0490-tools-2.js |
| unitSheet | 33764 | 10 | — | 0490-tools-2.js |
| newestLine | 33777 | 1 | — | 0490-tools-2.js |
| openToolId | 33778 | 1 | — | 0490-tools-2.js |
| open3dTry | 33779 | 7 | — | 0490-tools-2.js |
| needLine | 33786 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33787 | 36 | — | 0490-tools-2.js |
| openAppCard | 33823 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33842 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33847 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33855 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33867 | 8 | — | 0500-lists.js |
| openLists | 33875 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33885 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33951 | 2 | — | 0510-result-actions.js |
| copyActs | 33953 | 1 | — | 0510-result-actions.js |
| valueSheet | 33954 | 6 | — | 0510-result-actions.js |
| resultSheet | 33968 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33981 | 7 | — | 0510-result-actions.js |
| keepResult | 33995 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34168 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34373 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34410 | 11 | — | 0520-settings.js |
| fitBar | 34427 | 8 | — | 0520-settings.js |
| fitEntry | 34445 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34461 | 10 | — | 0520-settings.js |
| precisionSheet | 34472 | 14 | — | 0520-settings.js |
| cycle | 34486 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34512 | 5 | — | 0530-about.js |
| shareApp | 34518 | 6 | — | 0530-about.js |
| sendFeedback | 34526 | 9 | — | 0530-about.js |
| openAbout | 34535 | 51 | — | 0530-about.js |
| loadLicenses | 34587 | 10 | — | 0530-about.js |
| openLicenses | 34597 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34627 | 1 | — | 0540-pro.js |
| proPrompt | 34633 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34670 | 5 | — | 0540-pro.js |
| openTerms | 34678 | 1 | — | 0540-pro.js |
| cautionLine | 34684 | 4 | — | 0540-pro.js |
| joinSentences | 34689 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34694 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34706 | 1 | — | 0540-pro.js |
| PRO_LINE | 34708 | 24 | — | 0540-pro.js |
| PRO_INFO | 34733 | 32 | — | 0540-pro.js |
| proFeatures | 34769 | 7 | — | 0540-pro.js |
| proIco | 34799 | 6 | — | 0540-pro.js |
| freeFeatures | 34806 | 6 | — | 0540-pro.js |
| openPro | 34812 | 7 | — | 0540-pro.js |
| proStrip | 34823 | 18 | — | 0540-pro.js |
| fillPro | 34841 | 78 | — | 0540-pro.js |
| buyPro | 34919 | 4 | — | 0540-pro.js |
| restorePro | 34923 | 5 | — | 0540-pro.js |
| proChanged | 34929 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34945 | 30 | — | 0550-export.js |
| plainNumber | 34980 | 4 | — | 0550-export.js |
| clearHistImport | 34992 | 4 | histImport | 0550-export.js |
| importHistory | 34996 | 6 | histImport | 0550-export.js |
| csvContext | 35017 | 6 | — | 0550-export.js |
| readContext | 35023 | 13 | — | 0550-export.js |
| mapSnapshot | 35036 | 1 | — | 0550-export.js |
| fitFormOk | 35041 | 1 | — | 0550-export.js |
| histArith | 35047 | 28 | — | 0550-export.js |
| histValueOk | 35075 | 1 | — | 0550-export.js |
| histDec | 35083 | 1 | — | 0550-export.js |
| histKindCell | 35091 | 1 | — | 0550-export.js |
| histValueCell | 35098 | 1 | — | 0550-export.js |
| histSolFits | 35101 | 9 | — | 0550-export.js |
| histValueFits | 35113 | 21 | — | 0550-export.js |
| histToolFromFile | 35138 | 15 | — | 0550-export.js |
| histKeyExpr | 35154 | 1 | — | 0550-export.js |
| histFromComma | 35156 | 7 | — | 0550-export.js |
| histFromFile | 35167 | 6 | — | 0550-export.js |
| histExprFromFile | 35176 | 4 | — | 0550-export.js |
| histMinute | 35182 | 1 | — | 0550-export.js |
| histFileSame | 35195 | 23 | — | 0550-export.js |
| histAnswerKey | 35221 | 6 | — | 0550-export.js |
| histSameLine | 35230 | 2 | — | 0550-export.js |
| renumberRead | 35236 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35251 | 6 | — | 0550-export.js |
| parseHistoryFile | 35258 | 91 | — | 0550-export.js |
| histCsvKey | 35374 | 1 | — | 0550-export.js |
| readHistoryFile | 35383 | 85 | histPinned | 0550-export.js |
| historyFileText | 35472 | 1 | — | 0550-export.js |
| exportHistory | 35475 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35506 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35511 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35519 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35529 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35535 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35544 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35562 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35592 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35615 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35622 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35657 | 7 | — | 0570-back-pause.js |
| resetKeys | 35668 | 5 | — | 0570-back-pause.js |
| resetSheet | 35673 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35698 | 12 | — | 0570-back-pause.js |
| undoReady | 35712 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35716 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35718 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35721 | 7 | — | 0570-back-pause.js |
| resetAll | 35728 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35758 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35767 | 23 | — | 0570-back-pause.js |
| defsOf | 35790 | 1 | — | 0570-back-pause.js |
| namesGone | 35792 | 10 | — | 0570-back-pause.js |
| putBackLater | 35805 | 7 | — | 0570-back-pause.js |
| lostSheet | 35814 | 10 | — | 0570-back-pause.js |
| resetUndo | 35824 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35885 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35894 | 4 | — | 0570-back-pause.js |
| plainObj | 35898 | 1 | — | 0570-back-pause.js |
| keptInner | 35900 | 1 | — | 0570-back-pause.js |
| nameOk | 35902 | 1 | — | 0570-back-pause.js |
| textOk | 35903 | 1 | — | 0570-back-pause.js |
| defVarOk | 35904 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35905 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35908 | 2 | — | 0570-back-pause.js |
| backupValue | 35911 | 57 | — | 0570-back-pause.js |
| backupCheck | 35971 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36020 | 4 | — | 0570-back-pause.js |
| utf8Size | 36045 | 10 | — | 0570-back-pause.js |
| megabytes | 36055 | 1 | — | 0570-back-pause.js |
| groupedInt | 36056 | 1 | — | 0570-back-pause.js |
| backupOver | 36058 | 35 | — | 0570-back-pause.js |
| backupData | 36094 | 24 | — | 0570-back-pause.js |
| backupExport | 36118 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36155 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36169 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36187 | 13 | — | 0570-back-pause.js |
| backupArrived | 36201 | 7 | — | 0570-back-pause.js |
| backupSheet | 36209 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36239 | 1 | — | 0570-back-pause.js |
| defineEach | 36241 | 12 | — | 0570-back-pause.js |
| backupApply | 36253 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36304 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36305 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36338 | 3 | — | 0580-boot.js |
| activeSkin | 36341 | 1 | — | 0580-boot.js |
| skinFace | 36343 | 6 | — | 0580-boot.js |
| openSettingAt | 36350 | 8 | — | 0580-boot.js |
| openThemes | 36359 | 5 | — | 0580-boot.js |
| closeSkinTip | 36369 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36370 | 21 | skinTip | 0580-boot.js |
| tellBars | 36394 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36404 | 7 | — | 0580-boot.js |
| addKeyHint | 36412 | 4 | — | 0580-boot.js |
| syncKeyHints | 36416 | 6 | — | 0580-boot.js |
| fitKeyHints | 36424 | 13 | — | 0580-boot.js |
| applyTheme | 36438 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36469 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36493 | 20 | — | 0580-boot.js |
| chooseLanguage | 36516 | 5 | — | 0580-boot.js |
| langAutoLabel | 36522 | 5 | — | 0580-boot.js |
| langAutoNote | 36527 | 1 | — | 0580-boot.js |
| setLanguage | 36528 | 25 | — | 0580-boot.js |
| boot | 36577 | 28 | — | 0580-boot.js |
| startupMark | 36610 | 8 | — | 0580-boot.js |
| startEngine | 36618 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
