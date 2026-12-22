# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,258、ページの関数の一番上の関数 1,586、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22533 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30313 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29348 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23908 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22277 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5106 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27207 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25329 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16096 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33772 | 202 | settings | 0520-settings.js |
| openPlot | 13245 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21363 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24547 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32046 | 193 | tools | 0480-tools-1.js |
| openWhole | 8739 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18683 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20357 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19448 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16319 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21155 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31050 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28948 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11029 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25636 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31804 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16884 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15841 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15596 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13922 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20829 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11191 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1538 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2529 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27440 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1410 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10479 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1545 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2035 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2270 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25809 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7879 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2494 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25937 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29221 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1542 | 46 | 2 | keepLine, releaseKept |
| histSel | 1518 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1547 | 7 | 2 | liveCell, liveCellOff |
| page | 1829 | 7 | 2 | setPage, settingsChanged |
| sugData | 12102 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35886 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1518 | 4 | 2 | closeNews, showNews |
| memory | 1520 | 4 | 2 | memAdd, memOp |
| fromBand | 1548 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5083 | 3 | 2 | commit, commitWork |
| stopping | 5083 | 3 | 2 | commit, commitWork |
| skinTip | 35951 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1518 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1547 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1618 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1546 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5083 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11562 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12102 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34589 | 1 | 2 | clearHistImport, importHistory |
| S | 699 | 79 | 1 | openSettings |
| NF | 770 | 45 | 1 | applyNumFmt |
| commaMode | 770 | 36 | 1 | applyNumFmt |
| engineReady | 3097 | 11 | 1 | startEngine |
| ansNos | 1427 | 8 | 1 | setAnsNos |
| PRO | 993 | 6 | 1 | proChanged |
| keysFolded | 2079 | 6 | 1 | foldKeys |
| dualKeys | 2035 | 5 | 1 | applyDualKeys |
| histTouching | 1561 | 4 | 1 | histTouchEnd |
| rpnKeys | 1988 | 4 | 1 | buildKeypad |
| digitsSeen | 26652 | 4 | 1 | digitsMark |
| histReveal | 1551 | 3 | 1 | revealHistLine |
| pinch | 1678 | 3 | 1 | bindPinch |
| engineName | 34102 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1546 | 2 | 1 | showPreview |
| progEl | 2207 | 2 | 1 | progBand |
| previewTimer | 3097 | 2 | 1 | exprChanged |
| busyTimer | 5083 | 2 | 1 | commitWork |
| flashTimer | 5377 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 732 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 752 | 4 | — | 0050-number-format.js |
| localeFormat | 759 | 11 | — | 0050-number-format.js |
| groupLike | 777 | 14 | — | 0050-number-format.js |
| applyNumFmt | 792 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 814 | 13 | — | 0050-number-format.js |
| isDigit | 827 | 1 | — | 0050-number-format.js |
| ungroupDots | 833 | 4 | — | 0050-number-format.js |
| toInternal | 837 | 10 | — | 0050-number-format.js |
| toDisplay | 848 | 8 | — | 0050-number-format.js |
| mathSource | 872 | 13 | — | 0050-number-format.js |
| commaMath | 886 | 17 | — | 0050-number-format.js |
| decSign | 904 | 1 | — | 0050-number-format.js |
| digitSpaces | 916 | 21 | — | 0050-number-format.js |
| groupedRun | 940 | 11 | — | 0050-number-format.js |
| formatProblem | 952 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 994 | 8 | — | 0060-pro.js |
| proOffered | 1002 | 1 | — | 0060-pro.js |
| hasPro | 1003 | 1 | — | 0060-pro.js |
| proGate | 1074 | 6 | — | 0060-pro.js |
| maxPrecision | 1080 | 1 | — | 0060-pro.js |
| try3dLeft | 1090 | 4 | — | 0060-pro.js |
| can3d | 1094 | 1 | — | 0060-pro.js |
| may3d | 1096 | 1 | — | 0060-pro.js |
| open3dOk | 1098 | 6 | — | 0060-pro.js |
| startTry3d | 1104 | 6 | — | 0060-pro.js |
| endTry3d | 1111 | 7 | — | 0060-pro.js |
| showTry3d | 1118 | 1 | — | 0060-pro.js |
| trycadLeft | 1123 | 1 | — | 0060-pro.js |
| trycadMark | 1127 | 1 | — | 0060-pro.js |
| trycadWasOn | 1128 | 1 | — | 0060-pro.js |
| cadOk | 1129 | 12 | — | 0060-pro.js |
| endTrycad | 1141 | 6 | — | 0060-pro.js |
| left3d | 1149 | 6 | — | 0060-pro.js |
| reviewApi | 1179 | 4 | — | 0060-pro.js |
| reviewRec | 1183 | 1 | — | 0060-pro.js |
| installTime | 1191 | 6 | — | 0060-pro.js |
| reviewWhy | 1198 | 22 | — | 0060-pro.js |
| reviewMoment | 1221 | 6 | — | 0060-pro.js |
| askReview | 1227 | 6 | — | 0060-pro.js |
| reviewNote | 1233 | 1 | — | 0060-pro.js |
| noteUse | 1239 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1244 | 9 | — | 0060-pro.js |
| reviewDone | 1254 | 7 | — | 0060-pro.js |
| decimalsOnly | 1268 | 1 | — | 0060-pro.js |
| optsFor | 1269 | 4 | — | 0060-pro.js |
| addNotes | 1276 | 4 | — | 0060-pro.js |
| exactBeside | 1283 | 4 | — | 0060-pro.js |
| plainerForms | 1287 | 16 | — | 0060-pro.js |
| engineOpts | 1303 | 7 | — | 0060-pro.js |
| timeLimit | 1317 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1335 | 14 | — | 0070-history.js |
| histLineCheck | 1375 | 16 | — | 0070-history.js |
| validAnsNo | 1391 | 1 | — | 0070-history.js |
| histNoOf | 1409 | 1 | — | 0070-history.js |
| numberLines | 1412 | 6 | histNo | 0070-history.js |
| ansSkip | 1426 | 1 | — | 0070-history.js |
| setAnsNos | 1435 | 4 | ansNos | 0070-history.js |
| ansOf | 1441 | 13 | — | 0070-history.js |
| ansFollowHistory | 1456 | 12 | — | 0070-history.js |
| ansNowIndex | 1469 | 6 | — | 0070-history.js |
| toAsk | 1490 | 1 | — | 0070-history.js |
| askUses | 1491 | 16 | — | 0070-history.js |
| saveHistoryNow | 1508 | 1 | — | 0070-history.js |
| trimHistory | 1511 | 6 | — | 0070-history.js |
| clip | 1523 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1572 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1578 | 1 | — | 0080-elements-1.js |
| histUser | 1579 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1580 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1606 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1621 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1632 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1654 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1660 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1679 | 1 | — | 0080-elements-1.js |
| pinchApply | 1682 | 9 | — | 0080-elements-1.js |
| freezeLong | 1695 | 9 | — | 0080-elements-1.js |
| thawLong | 1704 | 1 | — | 0080-elements-1.js |
| bindPinch | 1705 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1815 | 1 | — | 0080-elements-1.js |
| makeKey | 1854 | 44 | — | 0080-elements-1.js |
| bindPress | 1901 | 26 | — | 0080-elements-1.js |
| openVarPop | 1930 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1944 | 1 | — | 0080-elements-1.js |
| symPage | 1948 | 23 | — | 0080-elements-1.js |
| symFields | 1972 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1989 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2037 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2060 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2061 | 12 | — | 0080-elements-1.js |
| foldKeys | 2080 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2096 | 35 | — | 0080-elements-1.js |
| setPage | 2131 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2144 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2157 | 9 | — | 0080-elements-1.js |
| progOn | 2177 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2178 | 4 | — | 0080-elements-1.js |
| progType | 2183 | 7 | — | 0080-elements-1.js |
| progInt | 2191 | 5 | — | 0080-elements-1.js |
| progParts | 2196 | 11 | — | 0080-elements-1.js |
| progBand | 2208 | 10 | progEl | 0080-elements-1.js |
| progSave | 2218 | 1 | — | 0080-elements-1.js |
| rpnClean | 2234 | 9 | — | 0080-elements-1.js |
| rpnItem | 2244 | 8 | — | 0080-elements-1.js |
| rpnLine | 2253 | 1 | — | 0080-elements-1.js |
| rpnFill | 2255 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2262 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2269 | 1 | — | 0080-elements-1.js |
| rpnSave | 2271 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2272 | 1 | — | 0080-elements-1.js |
| rpnKey | 2276 | 7 | — | 0080-elements-1.js |
| rpnArg | 2286 | 14 | — | 0080-elements-1.js |
| rpnWork | 2303 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2313 | 1 | — | 0080-elements-1.js |
| rpnTake | 2314 | 15 | — | 0080-elements-1.js |
| rpnOp | 2329 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2354 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2365 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2376 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2382 | 7 | — | 0080-elements-1.js |
| rpnShown | 2393 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2406 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2437 | 6 | — | 0080-elements-1.js |
| progRefresh | 2444 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2449 | 37 | — | 0080-elements-1.js |
| offerUndo | 2495 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2500 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2518 | 8 | — | 0080-elements-1.js |
| tgt | 2530 | 1 | — | 0080-elements-1.js |
| targetChanged | 2531 | 1 | — | 0080-elements-1.js |
| boxSelected | 2533 | 1 | — | 0080-elements-1.js |
| insert | 2534 | 32 | — | 0080-elements-1.js |
| naturalKey | 2571 | 17 | — | 0080-elements-1.js |
| naturalMove | 2590 | 11 | — | 0080-elements-1.js |
| mlOn | 2608 | 1 | — | 0080-elements-1.js |
| mlLoad | 2609 | 10 | — | 0080-elements-1.js |
| mlSetup | 2620 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2649 | 1 | — | 0080-elements-1.js |
| mlFromField | 2652 | 12 | — | 0080-elements-1.js |
| mlChanged | 2665 | 12 | — | 0080-elements-1.js |
| mlTidy | 2680 | 5 | — | 0080-elements-1.js |
| mlWords | 2686 | 5 | — | 0080-elements-1.js |
| mlTeX | 2696 | 15 | — | 0080-elements-1.js |
| mlInsert | 2712 | 11 | — | 0080-elements-1.js |
| mlAction | 2724 | 9 | — | 0080-elements-1.js |
| action | 2733 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2823 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2941 | 14 | — | 0080-elements-1.js |
| autosize | 2955 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2977 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2984 | 15 | — | 0080-elements-1.js |
| revealX | 2999 | 15 | — | 0080-elements-1.js |
| focusExpr | 3014 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3032 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3064 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3080 | 7 | — | 0090-elements-2.js |
| normalizeField | 3087 | 7 | — | 0090-elements-2.js |
| noteField | 3104 | 9 | — | 0090-elements-2.js |
| stepField | 3113 | 13 | — | 0090-elements-2.js |
| syncTyping | 3128 | 1 | — | 0090-elements-2.js |
| exprChanged | 3129 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3150 | 1 | — | 0090-elements-2.js |
| updateMathView | 3154 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3184 | 8 | — | 0090-elements-2.js |
| mathMarks | 3195 | 9 | — | 0090-elements-2.js |
| naturalSource | 3207 | 8 | — | 0090-elements-2.js |
| revealAt | 3215 | 10 | — | 0090-elements-2.js |
| revealIn | 3226 | 5 | — | 0090-elements-2.js |
| inputNotes | 3264 | 86 | — | 0090-elements-2.js |
| withNotes | 3351 | 10 | — | 0090-elements-2.js |
| previewFor | 3363 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3389 | 9 | — | 0090-elements-2.js |
| previewRefs | 3401 | 9 | — | 0090-elements-2.js |
| runPreview | 3410 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3445 | 16 | — | 0090-elements-2.js |
| shownText | 3462 | 6 | — | 0090-elements-2.js |
| displayResult | 3468 | 6 | — | 0090-elements-2.js |
| copyResultText | 3476 | 5 | — | 0090-elements-2.js |
| latexOf | 3484 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3518 | 20 | — | 0090-elements-2.js |
| ungroupText | 3540 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3546 | 4 | — | 0090-elements-2.js |
| resultText | 3550 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3561 | 40 | — | 0090-elements-2.js |
| supText | 3614 | 1 | — | 0090-elements-2.js |
| topApprox | 3616 | 13 | — | 0090-elements-2.js |
| resultLines | 3630 | 7 | — | 0090-elements-2.js |
| hasUnits | 3638 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3643 | 7 | — | 0090-elements-2.js |
| numberNodes | 3653 | 41 | — | 0090-elements-2.js |
| plainInto | 3695 | 13 | — | 0090-elements-2.js |
| groupText | 3714 | 14 | — | 0090-elements-2.js |
| mathWords | 3732 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3796 | 8 | — | 0090-elements-2.js |
| mjLoad | 3810 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3830 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3867 | 7 | — | 0090-elements-2.js |
| showResult | 3874 | 20 | — | 0090-elements-2.js |
| showReply | 3894 | 1 | — | 0090-elements-2.js |
| fitLines | 3897 | 27 | — | 0090-elements-2.js |
| mathResult | 3930 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4071 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4072 | 6 | — | 0090-elements-2.js |
| endsOpen | 4079 | 1 | — | 0090-elements-2.js |
| localMessage | 4080 | 13 | — | 0090-elements-2.js |
| sayable | 4101 | 1 | — | 0090-elements-2.js |
| POLE | 4102 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4103 | 1 | — | 0090-elements-2.js |
| typedCall | 4105 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4116 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4129 | 1 | — | 0100-giac-1.js |
| casKind | 4130 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4149 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4161 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4171 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4181 | 10 | — | 0100-giac-1.js |
| casHint | 4192 | 13 | — | 0100-giac-1.js |
| casLoad | 4208 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4212 | 9 | — | 0100-giac-1.js |
| casFailText | 4223 | 1 | — | 0100-giac-1.js |
| casPlain | 4230 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4231 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4236 | 6 | — | 0100-giac-1.js |
| casSame | 4244 | 5 | — | 0100-giac-1.js |
| casNum | 4265 | 6 | — | 0100-giac-1.js |
| casClose | 4273 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4278 | 1 | — | 0100-giac-1.js |
| listOf | 4279 | 1 | — | 0100-giac-1.js |
| casCheck | 4280 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4388 | 5 | — | 0100-giac-1.js |
| casDefinite | 4398 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4450 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4482 | 23 | — | 0100-giac-1.js |
| topSplit | 4506 | 9 | — | 0100-giac-1.js |
| casAngled | 4521 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4527 | 12 | — | 0100-giac-1.js |
| casTry | 4539 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4674 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4693 | 65 | — | 0100-giac-1.js |
| topArgs | 4759 | 10 | — | 0100-giac-1.js |
| engineForm | 4773 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4774 | 77 | — | 0100-giac-1.js |
| exactAgain | 4862 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4873 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4910 | 15 | — | 0100-giac-1.js |
| quantityName | 4925 | 1 | — | 0100-giac-1.js |
| dimText | 4927 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4939 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4944 | 25 | — | 0100-giac-1.js |
| showPreview | 4977 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4989 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4990 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4991 | 36 | — | 0100-giac-1.js |
| inchHint | 5030 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5041 | 1 | — | 0100-giac-1.js |
| symbolNote | 5044 | 20 | — | 0100-giac-1.js |
| inchNote | 5064 | 11 | — | 0100-giac-1.js |
| cutMessage | 5076 | 6 | — | 0100-giac-1.js |
| commit | 5094 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5106 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5371 | 1 | — | 0100-giac-1.js |
| keptStale | 5372 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5374 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5378 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5385 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5429 | 19 | — | 0100-giac-1.js |
| releaseKept | 5450 | 31 | kept | 0100-giac-1.js |
| keptCut | 5486 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5534 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5557 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5567 | 16 | — | 0100-giac-1.js |
| definitionMade | 5583 | 27 | — | 0100-giac-1.js |
| setInput | 5610 | 8 | — | 0100-giac-1.js |
| hasAns | 5624 | 1 | — | 0110-giac-2.js |
| ansResolved | 5625 | 13 | — | 0110-giac-2.js |
| ansAgain | 5643 | 22 | ansLater | 0110-giac-2.js |
| announce | 5688 | 7 | — | 0110-giac-2.js |
| formBoxes | 5721 | 1 | — | 0110-giac-2.js |
| cfRow | 5723 | 1 | — | 0110-giac-2.js |
| cfCol | 5724 | 1 | — | 0110-giac-2.js |
| cfOp | 5725 | 1 | — | 0110-giac-2.js |
| cfBig | 5726 | 1 | — | 0110-giac-2.js |
| cfT | 5727 | 1 | — | 0110-giac-2.js |
| cfLbl | 5728 | 1 | — | 0110-giac-2.js |
| textWidth | 5828 | 1 | — | 0110-giac-2.js |
| cfTeX | 5830 | 1 | — | 0110-giac-2.js |
| renderTeX | 5831 | 4 | — | 0110-giac-2.js |
| scanBox | 5839 | 11 | — | 0110-giac-2.js |
| boxText | 5851 | 5 | — | 0110-giac-2.js |
| isName | 5856 | 1 | — | 0110-giac-2.js |
| asUnknown | 5859 | 5 | — | 0110-giac-2.js |
| formUnknown | 5867 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5869 | 9 | — | 0110-giac-2.js |
| formVar | 5879 | 5 | — | 0110-giac-2.js |
| formValue | 5884 | 10 | — | 0110-giac-2.js |
| eqNames | 5895 | 4 | — | 0110-giac-2.js |
| countEq | 5899 | 1 | — | 0110-giac-2.js |
| formProblems | 5901 | 36 | — | 0110-giac-2.js |
| formMissing | 5938 | 9 | — | 0110-giac-2.js |
| openForm | 5948 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6071 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6133 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6157 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6207 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6211 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6246 | 7 | — | 0110-giac-2.js |
| showCellPos | 6253 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6258 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6286 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6296 | 1 | — | 0110-giac-2.js |
| buildEquations | 6297 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6331 | 2 | — | 0110-giac-2.js |
| removeEquation | 6333 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6344 | 6 | — | 0110-giac-2.js |
| eqSide | 6351 | 5 | — | 0110-giac-2.js |
| solveExpr | 6356 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6370 | 4 | — | 0110-giac-2.js |
| closeForm | 6374 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6386 | 4 | — | 0110-giac-2.js |
| focusBox | 6393 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6402 | 11 | — | 0110-giac-2.js |
| formEnter | 6416 | 17 | — | 0110-giac-2.js |
| formChanged | 6433 | 67 | — | 0110-giac-2.js |
| revealResult | 6504 | 14 | — | 0110-giac-2.js |
| formInsert | 6519 | 17 | — | 0110-giac-2.js |
| formCalculate | 6536 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6569 | 8 | — | 0110-giac-2.js |
| formRestore | 6577 | 8 | — | 0110-giac-2.js |
| formRemember | 6586 | 19 | — | 0110-giac-2.js |
| keepDraft | 6608 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6613 | 5 | — | 0110-giac-2.js |
| formStep | 6619 | 14 | — | 0110-giac-2.js |
| formClear | 6633 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6644 | 23 | — | 0110-giac-2.js |
| matrixCells | 6668 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6678 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6691 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6708 | 11 | — | 0110-giac-2.js |
| pasteValue | 6721 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6729 | 10 | — | 0110-giac-2.js |
| pastedValues | 6740 | 12 | — | 0110-giac-2.js |
| pasteText | 6754 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6760 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6827 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6836 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6865 | 27 | — | 0110-giac-2.js |
| parseBlock | 6892 | 17 | — | 0110-giac-2.js |
| formPaste | 6909 | 42 | — | 0110-giac-2.js |
| splitTop | 6953 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6964 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7007 | 8 | — | 0110-giac-2.js |
| hasX | 7021 | 1 | — | 0110-giac-2.js |
| hasVar | 7022 | 1 | — | 0110-giac-2.js |
| r6 | 7023 | 1 | — | 0110-giac-2.js |
| eqVars | 7024 | 4 | — | 0110-giac-2.js |
| formGraphable | 7028 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7048 | 11 | — | 0110-giac-2.js |
| around | 7059 | 1 | — | 0110-giac-2.js |
| pairText | 7060 | 1 | — | 0110-giac-2.js |
| formGraph | 7061 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7145 | 11 | — | 0120-giac-3.js |
| plotSystem | 7157 | 15 | — | 0120-giac-3.js |
| matrixRows | 7183 | 15 | — | 0120-giac-3.js |
| graphRoute | 7198 | 32 | — | 0120-giac-3.js |
| graphOf | 7230 | 23 | — | 0120-giac-3.js |
| graphLabel | 7254 | 2 | — | 0120-giac-3.js |
| plottable | 7261 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7270 | 1 | — | 0120-giac-3.js |
| beforeClose | 7272 | 4 | — | 0120-giac-3.js |
| selectBox | 7278 | 17 | — | 0120-giac-3.js |
| firstPart | 7297 | 5 | — | 0120-giac-3.js |
| referenceParts | 7315 | 1 | — | 0120-giac-3.js |
| referenceText | 7316 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7317 | 1 | — | 0120-giac-3.js |
| lineRefs | 7319 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7320 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7342 | 16 | — | 0120-giac-3.js |
| rowValue | 7363 | 7 | — | 0120-giac-3.js |
| insertText | 7373 | 7 | — | 0120-giac-3.js |
| wrapValue | 7380 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7394 | 7 | — | 0120-giac-3.js |
| roundHowText | 7402 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7408 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7433 | 4 | — | 0120-giac-3.js |
| halfUlp | 7438 | 5 | — | 0120-giac-3.js |
| keptValue | 7450 | 7 | — | 0120-giac-3.js |
| applyUnc | 7459 | 10 | — | 0120-giac-3.js |
| settlePM | 7473 | 1 | — | 0120-giac-3.js |
| settleUnc | 7478 | 21 | — | 0120-giac-3.js |
| pmRight | 7517 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7518 | 1 | — | 0120-giac-3.js |
| lossKind | 7519 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7534 | 1 | — | 0120-giac-3.js |
| lossFound | 7537 | 17 | — | 0120-giac-3.js |
| settleLoss | 7556 | 31 | — | 0120-giac-3.js |
| lossPreview | 7589 | 6 | — | 0120-giac-3.js |
| decParts | 7597 | 6 | — | 0120-giac-3.js |
| sigDigits | 7604 | 1 | — | 0120-giac-3.js |
| roundSig | 7606 | 12 | — | 0120-giac-3.js |
| decAgree | 7619 | 7 | — | 0120-giac-3.js |
| curPrecision | 7627 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7631 | 1 | — | 0120-giac-3.js |
| ansBack | 7647 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7666 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7669 | 1 | — | 0120-giac-3.js |
| bigTried | 7670 | 1 | — | 0120-giac-3.js |
| hpGet | 7671 | 1 | — | 0120-giac-3.js |
| selUnc | 7675 | 5 | — | 0120-giac-3.js |
| lineUsable | 7681 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7683 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7687 | 5 | — | 0120-giac-3.js |
| refApprox | 7693 | 10 | — | 0120-giac-3.js |
| refineRefs | 7707 | 30 | — | 0120-giac-3.js |
| lineAgain | 7742 | 1 | — | 0120-giac-3.js |
| bigExact | 7743 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7785 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7797 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7803 | 4 | — | 0120-giac-3.js |
| insertResult | 7808 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7846 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7855 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7857 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7863 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7864 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7872 | 1 | — | 0120-giac-3.js |
| renderHistory | 7880 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7919 | 4 | — | 0120-giac-3.js |
| drawOlder | 7923 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7938 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7942 | 12 | — | 0120-giac-3.js |
| historyItem | 7955 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8018 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8044 | 16 | — | 0120-giac-3.js |
| oneItems | 8066 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8067 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8068 | 11 | — | 0120-giac-3.js |
| oneLines | 8079 | 14 | — | 0120-giac-3.js |
| edgeFade | 8095 | 6 | — | 0120-giac-3.js |
| fadeSel | 8105 | 1 | — | 0120-giac-3.js |
| fadesIn | 8106 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8119 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8128 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8154 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8205 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8206 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8214 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8248 | 89 | — | 0120-giac-3.js |
| functionOfX | 8340 | 8 | — | 0120-giac-3.js |
| outerParens | 8349 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8368 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8427 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8437 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8447 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8460 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8464 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8476 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8488 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8491 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8517 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8525 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8554 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8555 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8559 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8579 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8692 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8739 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8928 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8993 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9025 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9045 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10157 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10169 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10192 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10199 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10216 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10220 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10221 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10233 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10244 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10306 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10345 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10463 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10505 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10512 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10513 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10526 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10527 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10528 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10534 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10560 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10568 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10634 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10676 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10685 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10694 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10703 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10713 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10727 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10743 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10748 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10760 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10761 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10762 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10764 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10767 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10774 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10786 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10787 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10789 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10798 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10801 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10812 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10813 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10830 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10845 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10859 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10860 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10862 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10909 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10927 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10935 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10956 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10957 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10968 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10981 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11015 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11029 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11183 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11192 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11210 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11219 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11240 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11246 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11267 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11273 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11283 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11298 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11330 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11335 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11374 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11403 | 17 | — | 0150-a-line-of-the.js |
| panel | 11422 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11467 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11534 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11542 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11563 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11568 | 14 | — | 0160-examples.js |
| runStarter | 11582 | 6 | nextOpts | 0160-examples.js |
| useExample | 11732 | 5 | — | 0160-examples.js |
| openExamples | 11737 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11771 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11806 | 7 | — | 0170-catalogs.js |
| catName | 11850 | 1 | — | 0170-catalogs.js |
| openCatalog | 11969 | 73 | — | 0170-catalogs.js |
| catalogRow | 12042 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12075 | 11 | — | 0170-catalogs.js |
| useItem | 12086 | 5 | — | 0170-catalogs.js |
| unitText | 12128 | 5 | — | 0170-catalogs.js |
| loadSugData | 12133 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12140 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12168 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12184 | 15 | — | 0170-catalogs.js |
| unitsIn | 12201 | 14 | — | 0170-catalogs.js |
| unitNote | 12215 | 1 | — | 0170-catalogs.js |
| conversionChips | 12217 | 13 | — | 0170-catalogs.js |
| nameChips | 12232 | 40 | — | 0170-catalogs.js |
| unitCategory | 12273 | 4 | — | 0170-catalogs.js |
| showSuggest | 12277 | 11 | — | 0170-catalogs.js |
| applySuggest | 12289 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12310 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12352 | 62 | — | 0170-catalogs.js |
| argContext | 12419 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12437 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12473 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12501 | 1 | — | 0180-plot.js |
| topParts | 12503 | 12 | — | 0180-plot.js |
| topEquals | 12516 | 9 | — | 0180-plot.js |
| lineItems | 12528 | 28 | — | 0180-plot.js |
| equal2dKey | 12560 | 1 | — | 0180-plot.js |
| equal2dFor | 12561 | 9 | — | 0180-plot.js |
| plotItems | 12570 | 7 | — | 0180-plot.js |
| itemDefines | 12580 | 1 | — | 0180-plot.js |
| boxKind | 12594 | 1 | — | 0180-plot.js |
| tRange | 12596 | 1 | — | 0180-plot.js |
| sampleCurve | 12598 | 27 | — | 0180-plot.js |
| marchCells | 12627 | 48 | — | 0180-plot.js |
| gridAxis | 12675 | 1 | — | 0180-plot.js |
| computeImplicit | 12677 | 50 | — | 0180-plot.js |
| implicitWindow | 12728 | 8 | — | 0180-plot.js |
| shownExpr | 12739 | 1 | — | 0180-plot.js |
| setItems | 12740 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12780 | 1 | — | 0190-sliders.js |
| sliderLetters | 12782 | 13 | — | 0190-sliders.js |
| withSliders | 12796 | 4 | — | 0190-sliders.js |
| sliderOf | 12803 | 9 | — | 0190-sliders.js |
| sliderSet | 12812 | 5 | — | 0190-sliders.js |
| sliderNum | 12818 | 5 | — | 0190-sliders.js |
| sliderValues | 12823 | 5 | — | 0190-sliders.js |
| sliderShown | 12828 | 1 | — | 0190-sliders.js |
| sliderBox | 12831 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12957 | 22 | — | 0190-sliders.js |
| sliderGif | 12981 | 39 | — | 0190-sliders.js |
| frameWithBand | 13021 | 12 | — | 0190-sliders.js |
| closedCurve | 13035 | 6 | — | 0190-sliders.js |
| selfCrossings | 13047 | 35 | — | 0190-sliders.js |
| crossesItself | 13082 | 38 | — | 0190-sliders.js |
| overlapShare | 13123 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13159 | 1 | — | 0190-sliders.js |
| curveValue | 13160 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13174 | 23 | — | 0190-sliders.js |
| computeCurves | 13197 | 9 | — | 0190-sliders.js |
| curvesBox | 13207 | 8 | — | 0190-sliders.js |
| drawCurves | 13215 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13235 | 10 | — | 0190-sliders.js |
| openPlot | 13245 | 197 | — | 0190-sliders.js |
| openPlotWith | 13450 | 30 | — | 0190-sliders.js |
| askEngine | 13486 | 4 | — | 0190-sliders.js |
| numValue | 13494 | 4 | — | 0190-sliders.js |
| exactText | 13499 | 4 | — | 0190-sliders.js |
| applyPending | 13504 | 45 | — | 0190-sliders.js |
| compute | 13549 | 92 | — | 0190-sliders.js |
| autoView | 13641 | 50 | — | 0190-sliders.js |
| ctlRoom | 13692 | 4 | — | 0190-sliders.js |
| withoutRoom | 13697 | 5 | — | 0190-sliders.js |
| gifRoom | 13703 | 5 | — | 0190-sliders.js |
| niceStep | 13708 | 6 | — | 0190-sliders.js |
| engineNum | 13715 | 3 | — | 0190-sliders.js |
| fmt | 13719 | 7 | — | 0190-sliders.js |
| gridValues | 13728 | 8 | — | 0190-sliders.js |
| viewOk | 13737 | 4 | — | 0190-sliders.js |
| draw | 13741 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13852 | 27 | — | 0190-sliders.js |
| shortValue | 13881 | 10 | — | 0190-sliders.js |
| zoom | 13891 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13922 | 134 | — | 0190-sliders.js |
| showPoint | 14056 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14082 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14131 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14132 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14137 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14153 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14157 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14158 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14173 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14200 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14210 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14231 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14290 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14299 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14310 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14321 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14332 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14356 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14369 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14390 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14404 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14423 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14443 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14456 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14485 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14490 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14513 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14532 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14555 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14561 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14569 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14588 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14619 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14631 | 13 | — | 0220-only-where-the-functions.js |
| rangeNums | 14645 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14652 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14653 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14655 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14656 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14663 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14681 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14708 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14776 | 56 | — | 0230-area.js |
| syncAreaBox | 14833 | 8 | — | 0230-area.js |
| setAreaOpen | 14843 | 11 | — | 0230-area.js |
| revToggled | 14856 | 11 | — | 0230-area.js |
| revFailed | 14875 | 6 | — | 0230-area.js |
| revLit | 14881 | 1 | — | 0230-area.js |
| revTo3d | 14882 | 25 | — | 0230-area.js |
| revHint | 14909 | 13 | — | 0230-area.js |
| revReady | 14924 | 7 | — | 0230-area.js |
| buildShapes | 14935 | 27 | — | 0230-area.js |
| buildShapes2d | 14962 | 1 | — | 0230-area.js |
| drawShape2d | 14965 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14976 | 19 | — | 0230-area.js |
| areaG | 14995 | 1 | — | 0230-area.js |
| areaTyped | 14999 | 1 | — | 0230-area.js |
| areaPairChanged | 15000 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15067 | 16 | — | 0230-area.js |
| findCrossings | 15085 | 32 | — | 0230-area.js |
| niceNumber | 15119 | 14 | — | 0230-area.js |
| short | 15133 | 1 | — | 0230-area.js |
| numberPart | 15135 | 4 | — | 0230-area.js |
| splitRoots | 15140 | 8 | — | 0230-area.js |
| computeArea | 15151 | 10 | — | 0230-area.js |
| areaKey | 15162 | 4 | — | 0230-area.js |
| showAreaMode | 15166 | 7 | — | 0230-area.js |
| setAreaMode | 15173 | 11 | — | 0230-area.js |
| revealArea | 15185 | 9 | — | 0230-area.js |
| computeAreaOnly | 15195 | 72 | — | 0230-area.js |
| numberPartVec | 15267 | 1 | — | 0230-area.js |
| seriesY | 15270 | 11 | — | 0230-area.js |
| drawArea | 15281 | 88 | — | 0230-area.js |
| fmtK | 15370 | 5 | — | 0230-area.js |
| revState | 15376 | 4 | — | 0230-area.js |
| revUndoable | 15380 | 12 | — | 0230-area.js |
| revRestore | 15392 | 7 | — | 0230-area.js |
| revOpen | 15400 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15419 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15420 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15422 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15427 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15439 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15442 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15456 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15490 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15497 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15505 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15525 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15535 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15539 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15594 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15596 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15734 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15761 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15841 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15985 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16017 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16030 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16046 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16047 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16049 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16061 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16074 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16081 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16085 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16096 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16302 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16319 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16485 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16503 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16506 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16530 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16550 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16557 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16582 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16595 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16661 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16775 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16810 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16823 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16853 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16875 | 1 | — | 0260-volume.js |
| shapeTo3d | 16877 | 7 | — | 0260-volume.js |
| buildVolume3d | 16884 | 143 | — | 0260-volume.js |
| volumeAuto | 17029 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17041 | 6 | — | 0260-volume.js |
| drawSphere | 17049 | 25 | — | 0260-volume.js |
| clearVolume | 17075 | 8 | — | 0260-volume.js |
| setVolumeShade | 17085 | 15 | — | 0260-volume.js |
| solidNow | 17108 | 7 | — | 0260-volume.js |
| showSolidValues | 17115 | 17 | — | 0260-volume.js |
| solidRefresh | 17133 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17138 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17145 | 30 | — | 0260-volume.js |
| volumeSetup | 17176 | 10 | — | 0260-volume.js |
| realRegion | 17196 | 10 | — | 0260-volume.js |
| findRealRegion | 17206 | 58 | — | 0260-volume.js |
| signChanges | 17265 | 9 | — | 0260-volume.js |
| polar | 17274 | 1 | — | 0260-volume.js |
| regionExpr | 17277 | 6 | — | 0260-volume.js |
| regionNumeric | 17285 | 10 | — | 0260-volume.js |
| regionDigits | 17296 | 1 | — | 0260-volume.js |
| regionExact | 17302 | 1 | — | 0260-volume.js |
| regionIntegral | 17305 | 9 | — | 0260-volume.js |
| aboutValue | 17315 | 1 | — | 0260-volume.js |
| computeVolume | 17318 | 32 | — | 0260-volume.js |
| encOffer | 17353 | 9 | — | 0260-volume.js |
| computeSurface | 17364 | 64 | — | 0260-volume.js |
| encD | 17451 | 1 | — | 0260-volume.js |
| encGrid | 17453 | 5 | — | 0260-volume.js |
| encParts | 17459 | 22 | — | 0260-volume.js |
| encEdge | 17483 | 14 | — | 0260-volume.js |
| nearSimples | 17498 | 12 | — | 0260-volume.js |
| nearSimple | 17510 | 1 | — | 0260-volume.js |
| shiftSq | 17512 | 1 | — | 0260-volume.js |
| encValues | 17514 | 1 | — | 0260-volume.js |
| encRound | 17516 | 39 | — | 0260-volume.js |
| encRect | 17557 | 33 | — | 0260-volume.js |
| encSum | 17592 | 28 | — | 0260-volume.js |
| encNumeric | 17622 | 6 | — | 0260-volume.js |
| encText | 17629 | 12 | — | 0260-volume.js |
| encExpr | 17643 | 13 | — | 0260-volume.js |
| encIntegral | 17658 | 20 | — | 0260-volume.js |
| encRegion | 17681 | 34 | — | 0260-volume.js |
| computeEnclosed | 17716 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17806 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17807 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17821 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17838 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17840 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17939 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18011 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18028 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18028 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18030 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18037 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18052 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18060 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18066 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18100 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18110 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18122 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18206 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18212 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18230 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18303 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18305 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18314 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18339 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18370 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18436 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18456 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18469 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18480 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18481 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18487 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18537 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18538 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18544 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18568 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18577 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18608 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18615 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18618 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18625 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18643 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18647 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18670 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18677 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18682 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18683 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18866 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18879 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18929 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18937 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18953 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18987 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19005 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19006 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19013 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19019 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19031 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19036 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19051 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19070 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19091 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19141 | 10 | — | 0290-3d-plot-1.js |
| labText | 19152 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19155 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19156 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19167 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19182 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19187 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19206 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19221 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19250 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19252 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19254 | 1 | — | 0290-3d-plot-1.js |
| digits | 19256 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19266 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19270 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19277 | 29 | — | 0290-3d-plot-1.js |
| digText | 19307 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19316 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19318 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19320 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19324 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19336 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19416 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19425 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19441 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19448 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19617 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19644 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19673 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19694 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19706 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19719 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19732 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19792 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19795 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19824 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19902 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19933 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19975 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20021 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20028 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20034 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20043 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20048 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20054 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20055 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20056 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20060 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20061 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20062 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20070 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20122 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20146 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20203 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20233 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20264 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20288 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20295 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20350 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20357 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20568 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20587 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20630 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20633 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20634 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20636 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20640 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20646 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20761 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20809 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20829 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20964 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20977 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21034 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21155 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21320 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21363 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21563 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21584 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21586 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21597 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21616 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21647 | 1 | — | 0310-3d-plot-3.js |
| pp | 21649 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21652 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21659 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21669 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21676 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21714 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21754 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21762 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21769 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21799 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21801 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21808 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21825 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21839 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21914 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22029 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22099 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22128 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22181 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22206 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22265 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22277 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22529 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22533 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23316 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23329 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23350 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23381 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23601 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23602 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23604 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23613 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23614 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23616 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23619 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23620 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23626 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23637 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23638 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23651 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23684 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23698 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23718 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23741 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23765 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23786 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23801 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23821 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23846 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23856 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23879 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23908 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24432 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24438 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24440 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24459 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24517 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24521 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24527 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24535 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24547 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24749 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24752 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24755 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24756 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24757 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24783 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24790 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24802 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24811 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24831 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24854 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24860 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24864 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24883 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24921 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24965 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24999 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25001 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25002 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25008 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25010 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25022 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25035 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25047 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25058 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25077 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25090 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25112 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25119 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25131 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25136 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25181 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25209 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25224 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25261 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25329 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25540 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25565 | 14 | — | 0380-user-definitions.js |
| noteNames | 25580 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25596 | 26 | — | 0380-user-definitions.js |
| renameDef | 25626 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25635 | 1 | — | 0380-user-definitions.js |
| openDefs | 25636 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25783 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25791 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25810 | 9 | — | 0390-exchange-rates.js |
| openRates | 25819 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25853 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25863 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25864 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25873 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25884 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25894 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25938 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25959 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25971 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25984 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25997 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25998 | 28 | — | 0400-history-search-selection.js |
| selKey | 26031 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26032 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26056 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26081 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26089 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26117 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26125 | 12 | — | 0400-history-search-selection.js |
| selMore | 26137 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26210 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26215 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26227 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26228 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26244 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26253 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26278 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26303 | 12 | — | 0410-memory-keys.js |
| showMemory | 26315 | 6 | — | 0410-memory-keys.js |
| memOp | 26327 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26344 | 3 | — | 0410-memory-keys.js |
| memAdd | 26347 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26397 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26414 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26424 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26430 | 5 | — | 0420-what-is-new.js |
| closeNews | 26437 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26438 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26483 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26506 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26507 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26510 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26521 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26523 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26552 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26562 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26567 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26576 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26626 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26628 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26644 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26653 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26662 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26680 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26702 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26720 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26729 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26746 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26749 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26764 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26774 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26785 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26808 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26829 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26830 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26844 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26850 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26856 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26871 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26975 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26982 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27010 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27016 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27025 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27032 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27041 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27046 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27051 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27052 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27053 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27062 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27067 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27078 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27085 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27109 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27112 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27129 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27160 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27167 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27170 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27173 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27177 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27188 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27207 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27425 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27443 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27445 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27453 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27456 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27465 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27472 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27479 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27507 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27508 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27512 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27524 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27538 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27600 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27633 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27722 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27735 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27768 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27831 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27833 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27869 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27876 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27878 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27879 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27881 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27881 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27882 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27884 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27886 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27887 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27890 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27894 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27894 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27896 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27897 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27898 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27900 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27902 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27915 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27921 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27924 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27925 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27929 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27990 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28000 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28010 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28113 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28188 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28238 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28311 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28351 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28356 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28362 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28420 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28427 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28429 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28449 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28450 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28451 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28453 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28456 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28457 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28503 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28518 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28522 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28528 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28534 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28580 | 1 | — | 0450-conversion.js |
| fuelFrom | 28581 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28584 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28603 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28605 | 5 | — | 0460-statistics-1.js |
| statNum | 28611 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28626 | 5 | — | 0460-statistics-1.js |
| statVal | 28635 | 4 | — | 0460-statistics-1.js |
| statPlain | 28647 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28658 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28670 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28682 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28695 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28702 | 4 | — | 0460-statistics-1.js |
| statMedian | 28712 | 1 | — | 0460-statistics-1.js |
| statSum | 28716 | 5 | — | 0460-statistics-1.js |
| statOne | 28722 | 17 | — | 0460-statistics-1.js |
| allSame | 28742 | 1 | — | 0460-statistics-1.js |
| statLine | 28745 | 17 | — | 0460-statistics-1.js |
| statR2 | 28764 | 10 | — | 0460-statistics-1.js |
| statModels | 28775 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28894 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28904 | 14 | — | 0460-statistics-1.js |
| slipKey | 28946 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28948 | 155 | — | 0460-statistics-1.js |
| importDecode | 29118 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29135 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29156 | 7 | — | 0460-statistics-1.js |
| importParse | 29164 | 33 | — | 0460-statistics-1.js |
| importFailText | 29197 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29208 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29223 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29298 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29322 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29328 | 2 | — | 0460-statistics-1.js |
| noteWord | 29332 | 1 | — | 0460-statistics-1.js |
| noteUses | 29334 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29348 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30018 | 9 | — | 0460-statistics-1.js |
| DISTS | 30028 | 7 | — | 0460-statistics-1.js |
| distCheck | 30037 | 7 | — | 0460-statistics-1.js |
| distPdf | 30045 | 14 | — | 0460-statistics-1.js |
| distMoments | 30080 | 7 | — | 0470-statistics-2.js |
| distRange | 30087 | 8 | — | 0470-statistics-2.js |
| distExpr | 30101 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30118 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30161 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30189 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30205 | 8 | — | 0470-statistics-2.js |
| tickNum | 30213 | 1 | — | 0470-statistics-2.js |
| binStep | 30217 | 10 | — | 0470-statistics-2.js |
| statPoly | 30228 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30249 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30251 | 1 | — | 0470-statistics-2.js |
| statsNow | 30257 | 1 | — | 0470-statistics-2.js |
| statsWith | 30264 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30276 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30299 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30313 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31050 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31415 | 1 | — | 0480-tools-1.js |
| toolMatches | 31416 | 6 | — | 0480-tools-1.js |
| toolTexts | 31427 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31440 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31449 | 4 | — | 0480-tools-1.js |
| toolMoment | 31458 | 1 | — | 0480-tools-1.js |
| toolCopy | 31459 | 1 | — | 0480-tools-1.js |
| toolKeep | 31460 | 1 | — | 0480-tools-1.js |
| toolMemo | 31462 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31463 | 1 | — | 0480-tools-1.js |
| itApi | 31464 | 8 | — | 0480-tools-1.js |
| loadCAD | 31473 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31479 | 4 | — | 0480-tools-1.js |
| cadApi | 31483 | 12 | — | 0480-tools-1.js |
| openCAD | 31495 | 4 | — | 0480-tools-1.js |
| pickCad | 31501 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31526 | 8 | — | 0480-tools-1.js |
| cadArrived | 31534 | 26 | — | 0480-tools-1.js |
| loadAR | 31561 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31564 | 4 | — | 0480-tools-1.js |
| arApi | 31570 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31577 | 3 | — | 0480-tools-1.js |
| loadTech | 31583 | 4 | — | 0480-tools-1.js |
| jsonOf | 31587 | 1 | — | 0480-tools-1.js |
| techApi | 31588 | 23 | — | 0480-tools-1.js |
| openTech | 31611 | 3 | — | 0480-tools-1.js |
| addToolLine | 31616 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31630 | 1 | — | 0480-tools-1.js |
| itKindOf | 31635 | 15 | — | 0480-tools-1.js |
| itWork | 31650 | 4 | — | 0480-tools-1.js |
| itPreview | 31655 | 8 | — | 0480-tools-1.js |
| itCommit | 31664 | 8 | — | 0480-tools-1.js |
| updateItBand | 31675 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31691 | 3 | — | 0480-tools-1.js |
| useTool | 31694 | 11 | — | 0480-tools-1.js |
| toolRow | 31705 | 5 | — | 0480-tools-1.js |
| openTools | 31710 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31776 | 2 | — | 0480-tools-1.js |
| PV | 31779 | 23 | — | 0480-tools-1.js |
| PHYS | 31804 | 144 | — | 0480-tools-1.js |
| sigDigits | 31949 | 8 | — | 0480-tools-1.js |
| sigRound | 31959 | 13 | — | 0480-tools-1.js |
| unitShow | 31973 | 1 | — | 0480-tools-1.js |
| supNum | 31974 | 1 | — | 0480-tools-1.js |
| unitDim | 31977 | 8 | — | 0480-tools-1.js |
| physValue | 31987 | 11 | — | 0480-tools-1.js |
| physParse | 31999 | 6 | — | 0480-tools-1.js |
| physSolve | 32006 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32046 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32247 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32248 | 1 | — | 0480-tools-1.js |
| prRng | 32251 | 5 | — | 0480-tools-1.js |
| prGcd | 32256 | 1 | — | 0480-tools-1.js |
| prQ | 32257 | 1 | — | 0480-tools-1.js |
| prQtext | 32258 | 1 | — | 0480-tools-1.js |
| prPoly | 32261 | 9 | — | 0480-tools-1.js |
| prMake | 32271 | 75 | — | 0480-tools-1.js |
| prSteps | 32347 | 1 | — | 0480-tools-1.js |
| prAsk | 32348 | 6 | — | 0480-tools-1.js |
| prAnswer | 32355 | 8 | — | 0480-tools-1.js |
| prParts | 32364 | 7 | — | 0480-tools-1.js |
| prJudge | 32372 | 23 | — | 0480-tools-1.js |
| prHint | 32396 | 11 | — | 0480-tools-1.js |
| prRedo | 32407 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32408 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32409 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32413 | 2 | — | 0480-tools-1.js |
| prIsIT | 32415 | 1 | — | 0480-tools-1.js |
| prSub | 32416 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32417 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32418 | 76 | — | 0480-tools-1.js |
| prAskIT | 32494 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32520 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32532 | 18 | — | 0480-tools-1.js |
| prHintIT | 32551 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32579 | 32 | — | 0480-tools-1.js |
| itGoName | 32727 | 6 | — | 0490-tools-2.js |
| itGo | 32733 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32738 | 23 | — | 0490-tools-2.js |
| openITIndex | 32761 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32775 | 13 | — | 0490-tools-2.js |
| prPrint | 32788 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32798 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32908 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32992 | 1 | — | 0490-tools-2.js |
| cardOf | 33001 | 1 | — | 0490-tools-2.js |
| levelName | 33002 | 1 | — | 0490-tools-2.js |
| openLearn | 33003 | 30 | — | 0490-tools-2.js |
| cardGraph | 33034 | 34 | — | 0490-tools-2.js |
| cardExample | 33071 | 18 | — | 0490-tools-2.js |
| cardSection | 33089 | 1 | — | 0490-tools-2.js |
| symLearned | 33106 | 1 | — | 0490-tools-2.js |
| symDictInto | 33107 | 26 | — | 0490-tools-2.js |
| symExample | 33135 | 5 | — | 0490-tools-2.js |
| symSlider | 33141 | 25 | — | 0490-tools-2.js |
| openSymCard | 33167 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33194 | 33 | — | 0490-tools-2.js |
| openCard | 33228 | 34 | — | 0490-tools-2.js |
| autoArgs | 33263 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33273 | 27 | — | 0490-tools-2.js |
| keyWhere | 33304 | 8 | — | 0490-tools-2.js |
| howShown | 33312 | 1 | — | 0490-tools-2.js |
| howGo | 33313 | 1 | — | 0490-tools-2.js |
| howRow | 33314 | 9 | — | 0490-tools-2.js |
| cardForLine | 33324 | 24 | — | 0490-tools-2.js |
| cardKeys | 33349 | 1 | — | 0490-tools-2.js |
| cardHow | 33354 | 7 | — | 0490-tools-2.js |
| lsE | 33362 | 1 | — | 0490-tools-2.js |
| lsS | 33363 | 1 | — | 0490-tools-2.js |
| lessonFill | 33374 | 10 | — | 0490-tools-2.js |
| prHow | 33385 | 1 | — | 0490-tools-2.js |
| unitSheet | 33388 | 10 | — | 0490-tools-2.js |
| newestLine | 33401 | 1 | — | 0490-tools-2.js |
| openToolId | 33402 | 1 | — | 0490-tools-2.js |
| open3dTry | 33403 | 7 | — | 0490-tools-2.js |
| needLine | 33410 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33411 | 36 | — | 0490-tools-2.js |
| openAppCard | 33447 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33466 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33471 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33479 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33491 | 8 | — | 0500-lists.js |
| openLists | 33499 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33509 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33568 | 2 | — | 0510-result-actions.js |
| copyActs | 33570 | 1 | — | 0510-result-actions.js |
| valueSheet | 33571 | 6 | — | 0510-result-actions.js |
| resultSheet | 33579 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33593 | 7 | — | 0510-result-actions.js |
| keepResult | 33605 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33772 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33974 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34011 | 10 | — | 0520-settings.js |
| fitBar | 34027 | 8 | — | 0520-settings.js |
| fitEntry | 34045 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34061 | 10 | — | 0520-settings.js |
| precisionSheet | 34072 | 14 | — | 0520-settings.js |
| cycle | 34086 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34112 | 5 | — | 0530-about.js |
| shareApp | 34118 | 6 | — | 0530-about.js |
| sendFeedback | 34126 | 9 | — | 0530-about.js |
| openAbout | 34135 | 51 | — | 0530-about.js |
| loadLicenses | 34187 | 10 | — | 0530-about.js |
| openLicenses | 34197 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34227 | 1 | — | 0540-pro.js |
| proPrompt | 34233 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34270 | 5 | — | 0540-pro.js |
| openTerms | 34278 | 1 | — | 0540-pro.js |
| cautionLine | 34284 | 4 | — | 0540-pro.js |
| joinSentences | 34289 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34294 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34306 | 1 | — | 0540-pro.js |
| PRO_LINE | 34308 | 24 | — | 0540-pro.js |
| PRO_INFO | 34333 | 32 | — | 0540-pro.js |
| proFeatures | 34369 | 7 | — | 0540-pro.js |
| proIco | 34399 | 6 | — | 0540-pro.js |
| freeFeatures | 34406 | 6 | — | 0540-pro.js |
| openPro | 34412 | 7 | — | 0540-pro.js |
| proStrip | 34423 | 18 | — | 0540-pro.js |
| fillPro | 34441 | 78 | — | 0540-pro.js |
| buyPro | 34519 | 4 | — | 0540-pro.js |
| restorePro | 34523 | 5 | — | 0540-pro.js |
| proChanged | 34529 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34545 | 30 | — | 0550-export.js |
| plainNumber | 34580 | 4 | — | 0550-export.js |
| clearHistImport | 34592 | 4 | histImport | 0550-export.js |
| importHistory | 34596 | 6 | histImport | 0550-export.js |
| csvContext | 34617 | 6 | — | 0550-export.js |
| readContext | 34623 | 13 | — | 0550-export.js |
| mapSnapshot | 34636 | 1 | — | 0550-export.js |
| fitFormOk | 34641 | 1 | — | 0550-export.js |
| histArith | 34647 | 28 | — | 0550-export.js |
| histValueOk | 34675 | 1 | — | 0550-export.js |
| histDec | 34683 | 1 | — | 0550-export.js |
| histKindCell | 34691 | 1 | — | 0550-export.js |
| histValueCell | 34698 | 1 | — | 0550-export.js |
| histSolFits | 34701 | 9 | — | 0550-export.js |
| histValueFits | 34713 | 21 | — | 0550-export.js |
| histToolFromFile | 34738 | 15 | — | 0550-export.js |
| histKeyExpr | 34754 | 1 | — | 0550-export.js |
| histFromComma | 34756 | 7 | — | 0550-export.js |
| histFromFile | 34767 | 6 | — | 0550-export.js |
| histExprFromFile | 34776 | 4 | — | 0550-export.js |
| histMinute | 34782 | 1 | — | 0550-export.js |
| histFileSame | 34795 | 23 | — | 0550-export.js |
| histAnswerKey | 34821 | 6 | — | 0550-export.js |
| histSameLine | 34830 | 2 | — | 0550-export.js |
| renumberRead | 34836 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34851 | 6 | — | 0550-export.js |
| parseHistoryFile | 34858 | 91 | — | 0550-export.js |
| histCsvKey | 34974 | 1 | — | 0550-export.js |
| readHistoryFile | 34983 | 85 | histPinned | 0550-export.js |
| historyFileText | 35072 | 1 | — | 0550-export.js |
| exportHistory | 35075 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35106 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35111 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35119 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35129 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35135 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35144 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35162 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35192 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35215 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35222 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35257 | 7 | — | 0570-back-pause.js |
| resetKeys | 35268 | 5 | — | 0570-back-pause.js |
| resetSheet | 35273 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35298 | 12 | — | 0570-back-pause.js |
| undoReady | 35312 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35316 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35318 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35321 | 6 | — | 0570-back-pause.js |
| resetAll | 35327 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35357 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35366 | 23 | — | 0570-back-pause.js |
| defsOf | 35389 | 1 | — | 0570-back-pause.js |
| namesGone | 35391 | 10 | — | 0570-back-pause.js |
| putBackLater | 35403 | 7 | — | 0570-back-pause.js |
| resetUndo | 35410 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35471 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35480 | 4 | — | 0570-back-pause.js |
| plainObj | 35484 | 1 | — | 0570-back-pause.js |
| keptInner | 35486 | 1 | — | 0570-back-pause.js |
| nameOk | 35488 | 1 | — | 0570-back-pause.js |
| textOk | 35489 | 1 | — | 0570-back-pause.js |
| defVarOk | 35490 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35491 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35494 | 2 | — | 0570-back-pause.js |
| backupValue | 35497 | 56 | — | 0570-back-pause.js |
| backupCheck | 35556 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35605 | 4 | — | 0570-back-pause.js |
| utf8Size | 35630 | 10 | — | 0570-back-pause.js |
| megabytes | 35640 | 1 | — | 0570-back-pause.js |
| groupedInt | 35641 | 1 | — | 0570-back-pause.js |
| backupOver | 35643 | 35 | — | 0570-back-pause.js |
| backupData | 35679 | 24 | — | 0570-back-pause.js |
| backupExport | 35703 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35740 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35754 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35772 | 13 | — | 0570-back-pause.js |
| backupArrived | 35786 | 7 | — | 0570-back-pause.js |
| backupSheet | 35794 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35824 | 1 | — | 0570-back-pause.js |
| defineEach | 35826 | 12 | — | 0570-back-pause.js |
| backupApply | 35838 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35887 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35888 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35921 | 3 | — | 0580-boot.js |
| activeSkin | 35924 | 1 | — | 0580-boot.js |
| skinFace | 35926 | 6 | — | 0580-boot.js |
| openSettingAt | 35933 | 8 | — | 0580-boot.js |
| openThemes | 35942 | 5 | — | 0580-boot.js |
| closeSkinTip | 35952 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35953 | 21 | skinTip | 0580-boot.js |
| tellBars | 35977 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35987 | 7 | — | 0580-boot.js |
| addKeyHint | 35995 | 4 | — | 0580-boot.js |
| syncKeyHints | 35999 | 6 | — | 0580-boot.js |
| fitKeyHints | 36007 | 13 | — | 0580-boot.js |
| applyTheme | 36021 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36052 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36076 | 20 | — | 0580-boot.js |
| chooseLanguage | 36099 | 5 | — | 0580-boot.js |
| langAutoLabel | 36105 | 5 | — | 0580-boot.js |
| langAutoNote | 36110 | 1 | — | 0580-boot.js |
| setLanguage | 36111 | 25 | — | 0580-boot.js |
| boot | 36160 | 28 | — | 0580-boot.js |
| startupMark | 36193 | 8 | — | 0580-boot.js |
| startEngine | 36201 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
