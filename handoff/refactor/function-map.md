# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,027、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22388 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30153 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29195 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23761 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22132 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5062 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27058 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25182 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15955 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33586 | 202 | settings | 0520-settings.js |
| openPlot | 13124 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21218 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24400 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31862 | 191 | tools | 0480-tools-1.js |
| openWhole | 8675 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18541 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20212 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19303 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16178 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21010 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30890 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28796 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10944 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25489 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31620 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16743 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15700 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15455 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13801 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20684 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11106 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1524 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2514 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27288 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1396 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10408 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1531 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2020 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2255 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25662 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7829 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2479 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25790 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29069 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1528 | 45 | 2 | keepLine, releaseKept |
| histSel | 1504 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1533 | 7 | 2 | liveCell, liveCellOff |
| page | 1815 | 7 | 2 | setPage, settingsChanged |
| sugData | 11984 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35655 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1504 | 4 | 2 | closeNews, showNews |
| memory | 1506 | 4 | 2 | memAdd, memOp |
| fromBand | 1534 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5039 | 3 | 2 | commit, commitWork |
| stopping | 5039 | 3 | 2 | commit, commitWork |
| skinTip | 35720 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1504 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1533 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1604 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1532 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5039 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11446 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11984 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34402 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3082 | 11 | 1 | startEngine |
| ansNos | 1413 | 8 | 1 | setAnsNos |
| PRO | 983 | 6 | 1 | proChanged |
| keysFolded | 2064 | 6 | 1 | foldKeys |
| dualKeys | 2020 | 5 | 1 | applyDualKeys |
| histTouching | 1547 | 4 | 1 | histTouchEnd |
| rpnKeys | 1973 | 4 | 1 | buildKeypad |
| digitsSeen | 26503 | 4 | 1 | digitsMark |
| histReveal | 1537 | 3 | 1 | revealHistLine |
| pinch | 1664 | 3 | 1 | bindPinch |
| engineName | 33915 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1532 | 2 | 1 | showPreview |
| progEl | 2192 | 2 | 1 | progBand |
| previewTimer | 3082 | 2 | 1 | exprChanged |
| busyTimer | 5039 | 2 | 1 | commitWork |
| flashTimer | 5333 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 862 | 13 | — | 0050-number-format.js |
| commaMath | 876 | 17 | — | 0050-number-format.js |
| decSign | 894 | 1 | — | 0050-number-format.js |
| digitSpaces | 906 | 21 | — | 0050-number-format.js |
| groupedRun | 930 | 11 | — | 0050-number-format.js |
| formatProblem | 942 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 984 | 8 | — | 0060-pro.js |
| proOffered | 992 | 1 | — | 0060-pro.js |
| hasPro | 993 | 1 | — | 0060-pro.js |
| proGate | 1064 | 6 | — | 0060-pro.js |
| maxPrecision | 1070 | 1 | — | 0060-pro.js |
| try3dLeft | 1080 | 4 | — | 0060-pro.js |
| can3d | 1084 | 1 | — | 0060-pro.js |
| may3d | 1086 | 1 | — | 0060-pro.js |
| open3dOk | 1088 | 6 | — | 0060-pro.js |
| startTry3d | 1094 | 6 | — | 0060-pro.js |
| endTry3d | 1101 | 7 | — | 0060-pro.js |
| showTry3d | 1108 | 1 | — | 0060-pro.js |
| trycadLeft | 1113 | 1 | — | 0060-pro.js |
| trycadMark | 1117 | 1 | — | 0060-pro.js |
| trycadWasOn | 1118 | 1 | — | 0060-pro.js |
| cadOk | 1119 | 12 | — | 0060-pro.js |
| endTrycad | 1131 | 6 | — | 0060-pro.js |
| left3d | 1139 | 6 | — | 0060-pro.js |
| reviewApi | 1169 | 4 | — | 0060-pro.js |
| reviewRec | 1173 | 1 | — | 0060-pro.js |
| installTime | 1181 | 6 | — | 0060-pro.js |
| reviewWhy | 1188 | 22 | — | 0060-pro.js |
| reviewMoment | 1211 | 6 | — | 0060-pro.js |
| askReview | 1217 | 6 | — | 0060-pro.js |
| reviewNote | 1223 | 1 | — | 0060-pro.js |
| noteUse | 1229 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1234 | 9 | — | 0060-pro.js |
| reviewDone | 1244 | 7 | — | 0060-pro.js |
| decimalsOnly | 1258 | 1 | — | 0060-pro.js |
| optsFor | 1259 | 4 | — | 0060-pro.js |
| addNotes | 1266 | 4 | — | 0060-pro.js |
| exactBeside | 1273 | 4 | — | 0060-pro.js |
| plainerForms | 1277 | 16 | — | 0060-pro.js |
| engineOpts | 1293 | 7 | — | 0060-pro.js |
| timeLimit | 1303 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1321 | 14 | — | 0070-history.js |
| histLineCheck | 1361 | 16 | — | 0070-history.js |
| validAnsNo | 1377 | 1 | — | 0070-history.js |
| histNoOf | 1395 | 1 | — | 0070-history.js |
| numberLines | 1398 | 6 | histNo | 0070-history.js |
| ansSkip | 1412 | 1 | — | 0070-history.js |
| setAnsNos | 1421 | 4 | ansNos | 0070-history.js |
| ansOf | 1427 | 13 | — | 0070-history.js |
| ansFollowHistory | 1442 | 12 | — | 0070-history.js |
| ansNowIndex | 1455 | 6 | — | 0070-history.js |
| toAsk | 1476 | 1 | — | 0070-history.js |
| askUses | 1477 | 16 | — | 0070-history.js |
| saveHistoryNow | 1494 | 1 | — | 0070-history.js |
| trimHistory | 1497 | 6 | — | 0070-history.js |
| clip | 1509 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1558 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1564 | 1 | — | 0080-elements-1.js |
| histUser | 1565 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1566 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1592 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1607 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1618 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1640 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1646 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1665 | 1 | — | 0080-elements-1.js |
| pinchApply | 1668 | 9 | — | 0080-elements-1.js |
| freezeLong | 1681 | 9 | — | 0080-elements-1.js |
| thawLong | 1690 | 1 | — | 0080-elements-1.js |
| bindPinch | 1691 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1801 | 1 | — | 0080-elements-1.js |
| makeKey | 1840 | 44 | — | 0080-elements-1.js |
| bindPress | 1887 | 26 | — | 0080-elements-1.js |
| openVarPop | 1916 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1930 | 1 | — | 0080-elements-1.js |
| symPage | 1934 | 22 | — | 0080-elements-1.js |
| symFields | 1957 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1974 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2022 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2045 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2046 | 12 | — | 0080-elements-1.js |
| foldKeys | 2065 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2081 | 35 | — | 0080-elements-1.js |
| setPage | 2116 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2129 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2142 | 9 | — | 0080-elements-1.js |
| progOn | 2162 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2163 | 4 | — | 0080-elements-1.js |
| progType | 2168 | 7 | — | 0080-elements-1.js |
| progInt | 2176 | 5 | — | 0080-elements-1.js |
| progParts | 2181 | 11 | — | 0080-elements-1.js |
| progBand | 2193 | 10 | progEl | 0080-elements-1.js |
| progSave | 2203 | 1 | — | 0080-elements-1.js |
| rpnClean | 2219 | 9 | — | 0080-elements-1.js |
| rpnItem | 2229 | 8 | — | 0080-elements-1.js |
| rpnLine | 2238 | 1 | — | 0080-elements-1.js |
| rpnFill | 2240 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2247 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2254 | 1 | — | 0080-elements-1.js |
| rpnSave | 2256 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2257 | 1 | — | 0080-elements-1.js |
| rpnKey | 2261 | 7 | — | 0080-elements-1.js |
| rpnArg | 2271 | 14 | — | 0080-elements-1.js |
| rpnWork | 2288 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2298 | 1 | — | 0080-elements-1.js |
| rpnTake | 2299 | 15 | — | 0080-elements-1.js |
| rpnOp | 2314 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2339 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2350 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2361 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2367 | 7 | — | 0080-elements-1.js |
| rpnShown | 2378 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2391 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2422 | 6 | — | 0080-elements-1.js |
| progRefresh | 2429 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2434 | 37 | — | 0080-elements-1.js |
| offerUndo | 2480 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2485 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2503 | 8 | — | 0080-elements-1.js |
| tgt | 2515 | 1 | — | 0080-elements-1.js |
| targetChanged | 2516 | 1 | — | 0080-elements-1.js |
| boxSelected | 2518 | 1 | — | 0080-elements-1.js |
| insert | 2519 | 32 | — | 0080-elements-1.js |
| naturalKey | 2556 | 17 | — | 0080-elements-1.js |
| naturalMove | 2575 | 11 | — | 0080-elements-1.js |
| mlOn | 2593 | 1 | — | 0080-elements-1.js |
| mlLoad | 2594 | 10 | — | 0080-elements-1.js |
| mlSetup | 2605 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2634 | 1 | — | 0080-elements-1.js |
| mlFromField | 2637 | 12 | — | 0080-elements-1.js |
| mlChanged | 2650 | 12 | — | 0080-elements-1.js |
| mlTidy | 2665 | 5 | — | 0080-elements-1.js |
| mlWords | 2671 | 5 | — | 0080-elements-1.js |
| mlTeX | 2681 | 15 | — | 0080-elements-1.js |
| mlInsert | 2697 | 11 | — | 0080-elements-1.js |
| mlAction | 2709 | 9 | — | 0080-elements-1.js |
| action | 2718 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2808 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2926 | 14 | — | 0080-elements-1.js |
| autosize | 2940 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2962 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2969 | 15 | — | 0080-elements-1.js |
| revealX | 2984 | 15 | — | 0080-elements-1.js |
| focusExpr | 2999 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3017 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3049 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3065 | 7 | — | 0090-elements-2.js |
| normalizeField | 3072 | 7 | — | 0090-elements-2.js |
| noteField | 3089 | 9 | — | 0090-elements-2.js |
| stepField | 3098 | 13 | — | 0090-elements-2.js |
| syncTyping | 3113 | 1 | — | 0090-elements-2.js |
| exprChanged | 3114 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3135 | 1 | — | 0090-elements-2.js |
| updateMathView | 3139 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3169 | 8 | — | 0090-elements-2.js |
| mathMarks | 3180 | 9 | — | 0090-elements-2.js |
| naturalSource | 3192 | 8 | — | 0090-elements-2.js |
| revealAt | 3200 | 10 | — | 0090-elements-2.js |
| revealIn | 3211 | 5 | — | 0090-elements-2.js |
| inputNotes | 3248 | 80 | — | 0090-elements-2.js |
| withNotes | 3329 | 10 | — | 0090-elements-2.js |
| previewFor | 3341 | 25 | — | 0090-elements-2.js |
| runPreview | 3366 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3403 | 16 | — | 0090-elements-2.js |
| shownText | 3420 | 6 | — | 0090-elements-2.js |
| displayResult | 3426 | 6 | — | 0090-elements-2.js |
| copyResultText | 3434 | 5 | — | 0090-elements-2.js |
| latexOf | 3442 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3476 | 20 | — | 0090-elements-2.js |
| ungroupText | 3498 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3504 | 4 | — | 0090-elements-2.js |
| resultText | 3508 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3519 | 40 | — | 0090-elements-2.js |
| supText | 3572 | 1 | — | 0090-elements-2.js |
| topApprox | 3574 | 13 | — | 0090-elements-2.js |
| resultLines | 3588 | 7 | — | 0090-elements-2.js |
| hasUnits | 3596 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3601 | 7 | — | 0090-elements-2.js |
| numberNodes | 3611 | 41 | — | 0090-elements-2.js |
| plainInto | 3653 | 13 | — | 0090-elements-2.js |
| groupText | 3672 | 14 | — | 0090-elements-2.js |
| mathWords | 3690 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3754 | 8 | — | 0090-elements-2.js |
| mjLoad | 3768 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3788 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3825 | 7 | — | 0090-elements-2.js |
| showResult | 3832 | 20 | — | 0090-elements-2.js |
| fitLines | 3854 | 27 | — | 0090-elements-2.js |
| mathResult | 3887 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4027 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4028 | 6 | — | 0090-elements-2.js |
| endsOpen | 4035 | 1 | — | 0090-elements-2.js |
| localMessage | 4036 | 13 | — | 0090-elements-2.js |
| sayable | 4057 | 1 | — | 0090-elements-2.js |
| POLE | 4058 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4059 | 1 | — | 0090-elements-2.js |
| typedCall | 4061 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4072 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4085 | 1 | — | 0100-giac-1.js |
| casKind | 4086 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4105 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4117 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4127 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4137 | 10 | — | 0100-giac-1.js |
| casHint | 4148 | 13 | — | 0100-giac-1.js |
| casLoad | 4164 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4168 | 9 | — | 0100-giac-1.js |
| casFailText | 4179 | 1 | — | 0100-giac-1.js |
| casPlain | 4186 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4187 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4192 | 6 | — | 0100-giac-1.js |
| casSame | 4200 | 5 | — | 0100-giac-1.js |
| casNum | 4221 | 6 | — | 0100-giac-1.js |
| casClose | 4229 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4234 | 1 | — | 0100-giac-1.js |
| listOf | 4235 | 1 | — | 0100-giac-1.js |
| casCheck | 4236 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4344 | 5 | — | 0100-giac-1.js |
| casDefinite | 4354 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4406 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4438 | 23 | — | 0100-giac-1.js |
| topSplit | 4462 | 9 | — | 0100-giac-1.js |
| casAngled | 4477 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4483 | 12 | — | 0100-giac-1.js |
| casTry | 4495 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4630 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4649 | 65 | — | 0100-giac-1.js |
| topArgs | 4715 | 10 | — | 0100-giac-1.js |
| engineForm | 4729 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4730 | 77 | — | 0100-giac-1.js |
| exactAgain | 4818 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4829 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4866 | 15 | — | 0100-giac-1.js |
| quantityName | 4881 | 1 | — | 0100-giac-1.js |
| dimText | 4883 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4895 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4900 | 25 | — | 0100-giac-1.js |
| showPreview | 4933 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4945 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4946 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4947 | 36 | — | 0100-giac-1.js |
| inchHint | 4986 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4997 | 1 | — | 0100-giac-1.js |
| symbolNote | 5000 | 20 | — | 0100-giac-1.js |
| inchNote | 5020 | 11 | — | 0100-giac-1.js |
| cutMessage | 5032 | 6 | — | 0100-giac-1.js |
| commit | 5050 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5062 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5327 | 1 | — | 0100-giac-1.js |
| keptStale | 5328 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5330 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5334 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5341 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5385 | 19 | — | 0100-giac-1.js |
| releaseKept | 5406 | 31 | kept | 0100-giac-1.js |
| keptCut | 5442 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5490 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5513 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5523 | 16 | — | 0100-giac-1.js |
| definitionMade | 5539 | 27 | — | 0100-giac-1.js |
| setInput | 5566 | 8 | — | 0100-giac-1.js |
| hasAns | 5580 | 1 | — | 0110-giac-2.js |
| ansResolved | 5581 | 13 | — | 0110-giac-2.js |
| ansAgain | 5599 | 22 | ansLater | 0110-giac-2.js |
| announce | 5644 | 7 | — | 0110-giac-2.js |
| formBoxes | 5677 | 1 | — | 0110-giac-2.js |
| cfRow | 5679 | 1 | — | 0110-giac-2.js |
| cfCol | 5680 | 1 | — | 0110-giac-2.js |
| cfOp | 5681 | 1 | — | 0110-giac-2.js |
| cfBig | 5682 | 1 | — | 0110-giac-2.js |
| cfT | 5683 | 1 | — | 0110-giac-2.js |
| cfLbl | 5684 | 1 | — | 0110-giac-2.js |
| textWidth | 5784 | 1 | — | 0110-giac-2.js |
| cfTeX | 5786 | 1 | — | 0110-giac-2.js |
| renderTeX | 5787 | 4 | — | 0110-giac-2.js |
| scanBox | 5795 | 11 | — | 0110-giac-2.js |
| boxText | 5807 | 5 | — | 0110-giac-2.js |
| isName | 5812 | 1 | — | 0110-giac-2.js |
| asUnknown | 5815 | 5 | — | 0110-giac-2.js |
| formUnknown | 5823 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5825 | 9 | — | 0110-giac-2.js |
| formVar | 5835 | 5 | — | 0110-giac-2.js |
| formValue | 5840 | 10 | — | 0110-giac-2.js |
| eqNames | 5851 | 4 | — | 0110-giac-2.js |
| countEq | 5855 | 1 | — | 0110-giac-2.js |
| formProblems | 5857 | 36 | — | 0110-giac-2.js |
| formMissing | 5894 | 9 | — | 0110-giac-2.js |
| openForm | 5904 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6025 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6087 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6111 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6161 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6165 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6200 | 7 | — | 0110-giac-2.js |
| showCellPos | 6207 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6212 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6240 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6250 | 1 | — | 0110-giac-2.js |
| buildEquations | 6251 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6285 | 2 | — | 0110-giac-2.js |
| removeEquation | 6287 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6298 | 6 | — | 0110-giac-2.js |
| eqSide | 6305 | 5 | — | 0110-giac-2.js |
| solveExpr | 6310 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6324 | 4 | — | 0110-giac-2.js |
| closeForm | 6328 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6340 | 4 | — | 0110-giac-2.js |
| focusBox | 6347 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6356 | 11 | — | 0110-giac-2.js |
| formEnter | 6370 | 17 | — | 0110-giac-2.js |
| formChanged | 6387 | 63 | — | 0110-giac-2.js |
| revealResult | 6454 | 14 | — | 0110-giac-2.js |
| formInsert | 6469 | 17 | — | 0110-giac-2.js |
| formCalculate | 6486 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6519 | 8 | — | 0110-giac-2.js |
| formRestore | 6527 | 8 | — | 0110-giac-2.js |
| formRemember | 6536 | 19 | — | 0110-giac-2.js |
| keepDraft | 6558 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6563 | 5 | — | 0110-giac-2.js |
| formStep | 6569 | 14 | — | 0110-giac-2.js |
| formClear | 6583 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6594 | 23 | — | 0110-giac-2.js |
| matrixCells | 6618 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6628 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6641 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6658 | 11 | — | 0110-giac-2.js |
| pasteValue | 6671 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6679 | 10 | — | 0110-giac-2.js |
| pastedValues | 6690 | 12 | — | 0110-giac-2.js |
| pasteText | 6704 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6710 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6777 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6786 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6815 | 27 | — | 0110-giac-2.js |
| parseBlock | 6842 | 17 | — | 0110-giac-2.js |
| formPaste | 6859 | 42 | — | 0110-giac-2.js |
| splitTop | 6903 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6914 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6957 | 8 | — | 0110-giac-2.js |
| hasX | 6971 | 1 | — | 0110-giac-2.js |
| hasVar | 6972 | 1 | — | 0110-giac-2.js |
| r6 | 6973 | 1 | — | 0110-giac-2.js |
| eqVars | 6974 | 4 | — | 0110-giac-2.js |
| formGraphable | 6978 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6998 | 11 | — | 0110-giac-2.js |
| around | 7009 | 1 | — | 0110-giac-2.js |
| pairText | 7010 | 1 | — | 0110-giac-2.js |
| formGraph | 7011 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7095 | 11 | — | 0120-giac-3.js |
| plotSystem | 7107 | 15 | — | 0120-giac-3.js |
| matrixRows | 7133 | 15 | — | 0120-giac-3.js |
| graphRoute | 7148 | 32 | — | 0120-giac-3.js |
| graphOf | 7180 | 23 | — | 0120-giac-3.js |
| graphLabel | 7204 | 2 | — | 0120-giac-3.js |
| plottable | 7211 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7220 | 1 | — | 0120-giac-3.js |
| beforeClose | 7222 | 4 | — | 0120-giac-3.js |
| selectBox | 7228 | 17 | — | 0120-giac-3.js |
| firstPart | 7247 | 5 | — | 0120-giac-3.js |
| referenceParts | 7265 | 1 | — | 0120-giac-3.js |
| referenceText | 7266 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7267 | 1 | — | 0120-giac-3.js |
| lineRefs | 7269 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7270 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7292 | 16 | — | 0120-giac-3.js |
| rowValue | 7313 | 7 | — | 0120-giac-3.js |
| insertText | 7323 | 7 | — | 0120-giac-3.js |
| wrapValue | 7330 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7344 | 7 | — | 0120-giac-3.js |
| roundHowText | 7352 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7358 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7383 | 4 | — | 0120-giac-3.js |
| halfUlp | 7388 | 5 | — | 0120-giac-3.js |
| keptValue | 7400 | 7 | — | 0120-giac-3.js |
| applyUnc | 7409 | 10 | — | 0120-giac-3.js |
| settlePM | 7423 | 1 | — | 0120-giac-3.js |
| settleUnc | 7428 | 21 | — | 0120-giac-3.js |
| pmRight | 7467 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7468 | 1 | — | 0120-giac-3.js |
| lossKind | 7469 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7484 | 1 | — | 0120-giac-3.js |
| lossFound | 7487 | 17 | — | 0120-giac-3.js |
| settleLoss | 7506 | 31 | — | 0120-giac-3.js |
| lossPreview | 7539 | 6 | — | 0120-giac-3.js |
| decParts | 7547 | 6 | — | 0120-giac-3.js |
| sigDigits | 7554 | 1 | — | 0120-giac-3.js |
| roundSig | 7556 | 12 | — | 0120-giac-3.js |
| decAgree | 7569 | 7 | — | 0120-giac-3.js |
| curPrecision | 7577 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7581 | 1 | — | 0120-giac-3.js |
| ansBack | 7597 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7616 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7619 | 1 | — | 0120-giac-3.js |
| bigTried | 7620 | 1 | — | 0120-giac-3.js |
| hpGet | 7621 | 1 | — | 0120-giac-3.js |
| selUnc | 7625 | 5 | — | 0120-giac-3.js |
| lineUsable | 7631 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7633 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7637 | 5 | — | 0120-giac-3.js |
| refApprox | 7643 | 10 | — | 0120-giac-3.js |
| refineRefs | 7657 | 30 | — | 0120-giac-3.js |
| lineAgain | 7692 | 1 | — | 0120-giac-3.js |
| bigExact | 7693 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7735 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7747 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7753 | 4 | — | 0120-giac-3.js |
| insertResult | 7758 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7796 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7805 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7807 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7813 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7814 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7822 | 1 | — | 0120-giac-3.js |
| renderHistory | 7830 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7869 | 4 | — | 0120-giac-3.js |
| drawOlder | 7873 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7888 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7892 | 12 | — | 0120-giac-3.js |
| historyItem | 7905 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7968 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7994 | 16 | — | 0120-giac-3.js |
| oneItems | 8015 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8016 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8017 | 11 | — | 0120-giac-3.js |
| oneLines | 8028 | 14 | — | 0120-giac-3.js |
| edgeFade | 8044 | 6 | — | 0120-giac-3.js |
| fadeSel | 8054 | 1 | — | 0120-giac-3.js |
| fadesIn | 8055 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8068 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8077 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8103 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8154 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8155 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8163 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8197 | 89 | — | 0120-giac-3.js |
| functionOfX | 8289 | 8 | — | 0120-giac-3.js |
| outerParens | 8298 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8317 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8376 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8386 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8396 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8409 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8413 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8425 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8436 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8439 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8459 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8465 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8473 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8500 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8520 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8633 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8675 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8864 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8929 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8961 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8981 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10093 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10105 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10128 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10131 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10135 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10152 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10153 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10165 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10176 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10238 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10277 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10392 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10434 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10441 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10442 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10455 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10456 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10457 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10463 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10489 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10497 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10563 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10605 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10614 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10623 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10632 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10642 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10656 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10672 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10677 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10689 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10690 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10691 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10693 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10696 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10703 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10715 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10716 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10718 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10727 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10730 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10741 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10742 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10759 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10774 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10775 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10777 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10824 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10842 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10850 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10871 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10872 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10883 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10896 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10930 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10944 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11098 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11107 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11125 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11134 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11155 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11161 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11182 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11188 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11198 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11213 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11245 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11250 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11289 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11308 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11352 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11419 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11427 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11447 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11452 | 14 | — | 0160-examples.js |
| runStarter | 11466 | 6 | nextOpts | 0160-examples.js |
| useExample | 11614 | 5 | — | 0160-examples.js |
| openExamples | 11619 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11653 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11688 | 7 | — | 0170-catalogs.js |
| catName | 11732 | 1 | — | 0170-catalogs.js |
| openCatalog | 11851 | 73 | — | 0170-catalogs.js |
| catalogRow | 11924 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11957 | 11 | — | 0170-catalogs.js |
| useItem | 11968 | 5 | — | 0170-catalogs.js |
| unitText | 12010 | 5 | — | 0170-catalogs.js |
| loadSugData | 12015 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12022 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12050 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12066 | 15 | — | 0170-catalogs.js |
| unitsIn | 12083 | 14 | — | 0170-catalogs.js |
| unitNote | 12097 | 1 | — | 0170-catalogs.js |
| conversionChips | 12099 | 13 | — | 0170-catalogs.js |
| nameChips | 12114 | 40 | — | 0170-catalogs.js |
| unitCategory | 12155 | 4 | — | 0170-catalogs.js |
| showSuggest | 12159 | 11 | — | 0170-catalogs.js |
| applySuggest | 12171 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12192 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12232 | 62 | — | 0170-catalogs.js |
| argContext | 12299 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12317 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12352 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12380 | 1 | — | 0180-plot.js |
| topParts | 12382 | 12 | — | 0180-plot.js |
| topEquals | 12395 | 9 | — | 0180-plot.js |
| lineItems | 12407 | 28 | — | 0180-plot.js |
| equal2dKey | 12439 | 1 | — | 0180-plot.js |
| equal2dFor | 12440 | 9 | — | 0180-plot.js |
| plotItems | 12449 | 7 | — | 0180-plot.js |
| itemDefines | 12459 | 1 | — | 0180-plot.js |
| boxKind | 12473 | 1 | — | 0180-plot.js |
| tRange | 12475 | 1 | — | 0180-plot.js |
| sampleCurve | 12477 | 27 | — | 0180-plot.js |
| marchCells | 12506 | 48 | — | 0180-plot.js |
| gridAxis | 12554 | 1 | — | 0180-plot.js |
| computeImplicit | 12556 | 50 | — | 0180-plot.js |
| implicitWindow | 12607 | 8 | — | 0180-plot.js |
| shownExpr | 12618 | 1 | — | 0180-plot.js |
| setItems | 12619 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12659 | 1 | — | 0190-sliders.js |
| sliderLetters | 12661 | 13 | — | 0190-sliders.js |
| withSliders | 12675 | 4 | — | 0190-sliders.js |
| sliderOf | 12682 | 9 | — | 0190-sliders.js |
| sliderSet | 12691 | 5 | — | 0190-sliders.js |
| sliderNum | 12697 | 5 | — | 0190-sliders.js |
| sliderValues | 12702 | 5 | — | 0190-sliders.js |
| sliderShown | 12707 | 1 | — | 0190-sliders.js |
| sliderBox | 12710 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12836 | 22 | — | 0190-sliders.js |
| sliderGif | 12860 | 39 | — | 0190-sliders.js |
| frameWithBand | 12900 | 12 | — | 0190-sliders.js |
| closedCurve | 12914 | 6 | — | 0190-sliders.js |
| selfCrossings | 12926 | 35 | — | 0190-sliders.js |
| crossesItself | 12961 | 38 | — | 0190-sliders.js |
| overlapShare | 13002 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13038 | 1 | — | 0190-sliders.js |
| curveValue | 13039 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13053 | 23 | — | 0190-sliders.js |
| computeCurves | 13076 | 9 | — | 0190-sliders.js |
| curvesBox | 13086 | 8 | — | 0190-sliders.js |
| drawCurves | 13094 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13114 | 10 | — | 0190-sliders.js |
| openPlot | 13124 | 197 | — | 0190-sliders.js |
| openPlotWith | 13329 | 30 | — | 0190-sliders.js |
| askEngine | 13365 | 4 | — | 0190-sliders.js |
| numValue | 13373 | 4 | — | 0190-sliders.js |
| exactText | 13378 | 4 | — | 0190-sliders.js |
| applyPending | 13383 | 45 | — | 0190-sliders.js |
| compute | 13428 | 92 | — | 0190-sliders.js |
| autoView | 13520 | 50 | — | 0190-sliders.js |
| ctlRoom | 13571 | 4 | — | 0190-sliders.js |
| withoutRoom | 13576 | 5 | — | 0190-sliders.js |
| gifRoom | 13582 | 5 | — | 0190-sliders.js |
| niceStep | 13587 | 6 | — | 0190-sliders.js |
| engineNum | 13594 | 3 | — | 0190-sliders.js |
| fmt | 13598 | 7 | — | 0190-sliders.js |
| gridValues | 13607 | 8 | — | 0190-sliders.js |
| viewOk | 13616 | 4 | — | 0190-sliders.js |
| draw | 13620 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13731 | 27 | — | 0190-sliders.js |
| shortValue | 13760 | 10 | — | 0190-sliders.js |
| zoom | 13770 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13801 | 134 | — | 0190-sliders.js |
| showPoint | 13935 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13961 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14010 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14011 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14016 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14032 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14036 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14037 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14052 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14079 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14089 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14110 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14169 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14178 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14189 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14200 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14211 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14235 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14248 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14269 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14283 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14302 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14322 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14335 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14362 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14364 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14369 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14392 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14411 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14434 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14440 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14447 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14466 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14492 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14504 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14517 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14524 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14525 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14527 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14528 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14534 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14551 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14578 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14646 | 56 | — | 0230-area.js |
| syncAreaBox | 14703 | 8 | — | 0230-area.js |
| setAreaOpen | 14713 | 11 | — | 0230-area.js |
| revToggled | 14726 | 11 | — | 0230-area.js |
| revFailed | 14745 | 6 | — | 0230-area.js |
| revLit | 14751 | 1 | — | 0230-area.js |
| revTo3d | 14752 | 25 | — | 0230-area.js |
| revHint | 14779 | 5 | — | 0230-area.js |
| revReady | 14786 | 7 | — | 0230-area.js |
| buildShapes | 14797 | 27 | — | 0230-area.js |
| buildShapes2d | 14824 | 1 | — | 0230-area.js |
| drawShape2d | 14827 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14838 | 19 | — | 0230-area.js |
| areaG | 14857 | 1 | — | 0230-area.js |
| areaTyped | 14861 | 1 | — | 0230-area.js |
| areaPairChanged | 14862 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14929 | 16 | — | 0230-area.js |
| findCrossings | 14947 | 32 | — | 0230-area.js |
| niceNumber | 14981 | 14 | — | 0230-area.js |
| short | 14995 | 1 | — | 0230-area.js |
| numberPart | 14997 | 4 | — | 0230-area.js |
| splitRoots | 15002 | 8 | — | 0230-area.js |
| computeArea | 15013 | 10 | — | 0230-area.js |
| areaKey | 15024 | 4 | — | 0230-area.js |
| showAreaMode | 15028 | 7 | — | 0230-area.js |
| setAreaMode | 15035 | 11 | — | 0230-area.js |
| revealArea | 15047 | 9 | — | 0230-area.js |
| computeAreaOnly | 15057 | 72 | — | 0230-area.js |
| numberPartVec | 15129 | 1 | — | 0230-area.js |
| seriesY | 15132 | 11 | — | 0230-area.js |
| drawArea | 15143 | 88 | — | 0230-area.js |
| fmtK | 15232 | 5 | — | 0230-area.js |
| revState | 15238 | 4 | — | 0230-area.js |
| revUndoable | 15242 | 12 | — | 0230-area.js |
| revRestore | 15254 | 7 | — | 0230-area.js |
| revOpen | 15262 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15281 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15282 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15284 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15289 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15299 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15302 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15315 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15349 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15356 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15364 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15384 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15394 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15398 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15453 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15455 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15593 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15620 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15700 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15844 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15876 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15889 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15905 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15906 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15908 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15920 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15933 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15940 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15944 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15955 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16161 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16178 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16344 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16362 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16365 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16389 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16409 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16416 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16441 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16454 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16520 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16634 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16669 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16682 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16712 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16734 | 1 | — | 0260-volume.js |
| shapeTo3d | 16736 | 7 | — | 0260-volume.js |
| buildVolume3d | 16743 | 143 | — | 0260-volume.js |
| volumeAuto | 16888 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16900 | 6 | — | 0260-volume.js |
| drawSphere | 16908 | 25 | — | 0260-volume.js |
| clearVolume | 16934 | 8 | — | 0260-volume.js |
| setVolumeShade | 16944 | 15 | — | 0260-volume.js |
| solidNow | 16967 | 7 | — | 0260-volume.js |
| showSolidValues | 16974 | 17 | — | 0260-volume.js |
| solidRefresh | 16992 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16997 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17004 | 30 | — | 0260-volume.js |
| volumeSetup | 17035 | 10 | — | 0260-volume.js |
| realRegion | 17055 | 9 | — | 0260-volume.js |
| findRealRegion | 17064 | 58 | — | 0260-volume.js |
| signChanges | 17123 | 9 | — | 0260-volume.js |
| polar | 17132 | 1 | — | 0260-volume.js |
| regionExpr | 17135 | 6 | — | 0260-volume.js |
| regionNumeric | 17143 | 10 | — | 0260-volume.js |
| regionDigits | 17154 | 1 | — | 0260-volume.js |
| regionExact | 17160 | 1 | — | 0260-volume.js |
| regionIntegral | 17163 | 9 | — | 0260-volume.js |
| aboutValue | 17173 | 1 | — | 0260-volume.js |
| computeVolume | 17176 | 32 | — | 0260-volume.js |
| encOffer | 17211 | 9 | — | 0260-volume.js |
| computeSurface | 17222 | 64 | — | 0260-volume.js |
| encD | 17309 | 1 | — | 0260-volume.js |
| encGrid | 17311 | 5 | — | 0260-volume.js |
| encParts | 17317 | 22 | — | 0260-volume.js |
| encEdge | 17341 | 14 | — | 0260-volume.js |
| nearSimples | 17356 | 12 | — | 0260-volume.js |
| nearSimple | 17368 | 1 | — | 0260-volume.js |
| shiftSq | 17370 | 1 | — | 0260-volume.js |
| encValues | 17372 | 1 | — | 0260-volume.js |
| encRound | 17374 | 39 | — | 0260-volume.js |
| encRect | 17415 | 33 | — | 0260-volume.js |
| encSum | 17450 | 28 | — | 0260-volume.js |
| encNumeric | 17480 | 6 | — | 0260-volume.js |
| encText | 17487 | 12 | — | 0260-volume.js |
| encExpr | 17501 | 13 | — | 0260-volume.js |
| encIntegral | 17516 | 20 | — | 0260-volume.js |
| encRegion | 17539 | 34 | — | 0260-volume.js |
| computeEnclosed | 17574 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17664 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17665 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17679 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17696 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17698 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17797 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17869 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17886 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17886 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17888 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17895 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17910 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17918 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17924 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17958 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17968 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17980 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18064 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18070 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18088 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18161 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18163 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18172 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18197 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18228 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18294 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18314 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18327 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18338 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18339 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18345 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18395 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18396 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18402 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18426 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18435 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18466 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18473 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18476 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18483 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18501 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18505 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18528 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18535 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18540 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18541 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18721 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18734 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18784 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18792 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18808 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18842 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18860 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18861 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18868 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18874 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18886 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18891 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18906 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18925 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18946 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18996 | 10 | — | 0290-3d-plot-1.js |
| labText | 19007 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19010 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19011 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19022 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19037 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19042 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19061 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19076 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19105 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19107 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19109 | 1 | — | 0290-3d-plot-1.js |
| digits | 19111 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19121 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19125 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19132 | 29 | — | 0290-3d-plot-1.js |
| digText | 19162 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19171 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19173 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19175 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19179 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19191 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19271 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19280 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19296 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19303 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19472 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19499 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19528 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19549 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19561 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19574 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19587 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19647 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19650 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19679 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19757 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19788 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19830 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19876 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19883 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19889 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19898 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19903 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19909 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19910 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19911 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19915 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19916 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19917 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19925 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19977 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20001 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20058 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20088 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20119 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20143 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20150 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20205 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20212 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20423 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20442 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20485 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20488 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20489 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20491 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20495 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20501 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20616 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20664 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20684 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20819 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20832 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20889 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21010 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21175 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21218 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21418 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21439 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21441 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21452 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21471 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21502 | 1 | — | 0310-3d-plot-3.js |
| pp | 21504 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21507 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21514 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21524 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21531 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21569 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21609 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21617 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21624 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21654 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21656 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21663 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21680 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21694 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21769 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21884 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21954 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21983 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22036 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22061 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22120 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22132 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22384 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22388 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23171 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23184 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23205 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23236 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23456 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23457 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23459 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23468 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23469 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23471 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23474 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23475 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23481 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23492 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23493 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23506 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23539 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23551 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23571 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23594 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23618 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23639 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23654 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23674 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23699 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23709 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23732 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23761 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24285 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24291 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24293 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24312 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24370 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24374 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24380 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24388 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24400 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24602 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24605 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24608 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24609 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24610 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24636 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24643 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24655 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24664 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24684 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24707 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24713 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24717 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24736 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24774 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24818 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24852 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24854 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24855 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24861 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24863 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24875 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24888 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24900 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24911 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24930 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24943 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24965 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24972 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24984 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24989 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25034 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25062 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25077 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25114 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25182 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25393 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25418 | 14 | — | 0380-user-definitions.js |
| noteNames | 25433 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25449 | 26 | — | 0380-user-definitions.js |
| renameDef | 25479 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25488 | 1 | — | 0380-user-definitions.js |
| openDefs | 25489 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25636 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25644 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25663 | 9 | — | 0390-exchange-rates.js |
| openRates | 25672 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25706 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25716 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25717 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25726 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25737 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25747 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25791 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25811 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25822 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25835 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25848 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25849 | 28 | — | 0400-history-search-selection.js |
| selKey | 25882 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25883 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25907 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25932 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25940 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25968 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25976 | 12 | — | 0400-history-search-selection.js |
| selMore | 25988 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26061 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26066 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26078 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26079 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26095 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26104 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26129 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26154 | 12 | — | 0410-memory-keys.js |
| showMemory | 26166 | 6 | — | 0410-memory-keys.js |
| memOp | 26178 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26195 | 3 | — | 0410-memory-keys.js |
| memAdd | 26198 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26248 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26265 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26275 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26281 | 5 | — | 0420-what-is-new.js |
| closeNews | 26288 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26289 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26334 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26357 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26358 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26361 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26372 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26374 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26403 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26413 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26418 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26427 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26477 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26479 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26495 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26504 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26513 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26531 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26553 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26571 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26580 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26597 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26600 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26606 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26615 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26625 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26636 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26659 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26680 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26681 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26695 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26701 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26707 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26722 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26826 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26833 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26861 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26867 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26876 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26883 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26892 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26897 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26902 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26903 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26904 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26913 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26918 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26929 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26936 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26960 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26963 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26980 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27011 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27018 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27021 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27024 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27028 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27039 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27058 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27273 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27291 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27293 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27301 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27304 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27313 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27320 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27327 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27355 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27356 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27360 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27372 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27386 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27448 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27481 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27570 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27583 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27616 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27679 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27681 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27717 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27724 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27727 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27730 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27732 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27734 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27735 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27746 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27748 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27750 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27763 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27769 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27772 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27777 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27838 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27848 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27858 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27961 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28036 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28086 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28159 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28199 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28204 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28210 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28268 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28275 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28277 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28299 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28301 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28305 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28351 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28366 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28370 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28376 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28382 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28428 | 1 | — | 0450-conversion.js |
| fuelFrom | 28429 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28432 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28451 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28453 | 5 | — | 0460-statistics-1.js |
| statNum | 28459 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28474 | 5 | — | 0460-statistics-1.js |
| statVal | 28483 | 4 | — | 0460-statistics-1.js |
| statPlain | 28495 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28506 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28518 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28530 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28543 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28550 | 4 | — | 0460-statistics-1.js |
| statMedian | 28560 | 1 | — | 0460-statistics-1.js |
| statSum | 28564 | 5 | — | 0460-statistics-1.js |
| statOne | 28570 | 17 | — | 0460-statistics-1.js |
| allSame | 28590 | 1 | — | 0460-statistics-1.js |
| statLine | 28593 | 17 | — | 0460-statistics-1.js |
| statR2 | 28612 | 10 | — | 0460-statistics-1.js |
| statModels | 28623 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28742 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28752 | 14 | — | 0460-statistics-1.js |
| slipKey | 28794 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28796 | 155 | — | 0460-statistics-1.js |
| importDecode | 28966 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28983 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29004 | 7 | — | 0460-statistics-1.js |
| importParse | 29012 | 33 | — | 0460-statistics-1.js |
| importFailText | 29045 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29056 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29071 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29146 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29170 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29176 | 2 | — | 0460-statistics-1.js |
| noteWord | 29179 | 1 | — | 0460-statistics-1.js |
| noteUses | 29181 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29195 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29858 | 9 | — | 0460-statistics-1.js |
| DISTS | 29868 | 7 | — | 0460-statistics-1.js |
| distCheck | 29877 | 7 | — | 0460-statistics-1.js |
| distPdf | 29885 | 14 | — | 0460-statistics-1.js |
| distMoments | 29920 | 7 | — | 0470-statistics-2.js |
| distRange | 29927 | 8 | — | 0470-statistics-2.js |
| distExpr | 29941 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29958 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30001 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30029 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30045 | 8 | — | 0470-statistics-2.js |
| tickNum | 30053 | 1 | — | 0470-statistics-2.js |
| binStep | 30057 | 10 | — | 0470-statistics-2.js |
| statPoly | 30068 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30089 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30091 | 1 | — | 0470-statistics-2.js |
| statsNow | 30097 | 1 | — | 0470-statistics-2.js |
| statsWith | 30104 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30116 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30139 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30153 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30890 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31255 | 1 | — | 0480-tools-1.js |
| toolMatches | 31256 | 6 | — | 0480-tools-1.js |
| toolTexts | 31267 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31280 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31289 | 4 | — | 0480-tools-1.js |
| toolMoment | 31298 | 1 | — | 0480-tools-1.js |
| toolCopy | 31299 | 1 | — | 0480-tools-1.js |
| toolKeep | 31300 | 1 | — | 0480-tools-1.js |
| toolMemo | 31302 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31303 | 1 | — | 0480-tools-1.js |
| itApi | 31304 | 8 | — | 0480-tools-1.js |
| loadCAD | 31313 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31319 | 4 | — | 0480-tools-1.js |
| cadApi | 31323 | 12 | — | 0480-tools-1.js |
| openCAD | 31335 | 4 | — | 0480-tools-1.js |
| pickCad | 31341 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31366 | 8 | — | 0480-tools-1.js |
| cadArrived | 31374 | 26 | — | 0480-tools-1.js |
| loadAR | 31401 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31404 | 4 | — | 0480-tools-1.js |
| arApi | 31410 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31417 | 3 | — | 0480-tools-1.js |
| loadTech | 31423 | 4 | — | 0480-tools-1.js |
| jsonOf | 31427 | 1 | — | 0480-tools-1.js |
| techApi | 31428 | 23 | — | 0480-tools-1.js |
| openTech | 31451 | 3 | — | 0480-tools-1.js |
| addToolLine | 31456 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31469 | 1 | — | 0480-tools-1.js |
| itKindOf | 31474 | 15 | — | 0480-tools-1.js |
| itWork | 31489 | 4 | — | 0480-tools-1.js |
| itPreview | 31494 | 8 | — | 0480-tools-1.js |
| itCommit | 31503 | 8 | — | 0480-tools-1.js |
| updateItBand | 31514 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31530 | 3 | — | 0480-tools-1.js |
| useTool | 31533 | 11 | — | 0480-tools-1.js |
| toolRow | 31544 | 5 | — | 0480-tools-1.js |
| openTools | 31549 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31592 | 2 | — | 0480-tools-1.js |
| PV | 31595 | 23 | — | 0480-tools-1.js |
| PHYS | 31620 | 144 | — | 0480-tools-1.js |
| sigDigits | 31765 | 8 | — | 0480-tools-1.js |
| sigRound | 31775 | 13 | — | 0480-tools-1.js |
| unitShow | 31789 | 1 | — | 0480-tools-1.js |
| supNum | 31790 | 1 | — | 0480-tools-1.js |
| unitDim | 31793 | 8 | — | 0480-tools-1.js |
| physValue | 31803 | 11 | — | 0480-tools-1.js |
| physParse | 31815 | 6 | — | 0480-tools-1.js |
| physSolve | 31822 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31862 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32061 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32062 | 1 | — | 0480-tools-1.js |
| prRng | 32065 | 5 | — | 0480-tools-1.js |
| prGcd | 32070 | 1 | — | 0480-tools-1.js |
| prQ | 32071 | 1 | — | 0480-tools-1.js |
| prQtext | 32072 | 1 | — | 0480-tools-1.js |
| prPoly | 32075 | 9 | — | 0480-tools-1.js |
| prMake | 32085 | 75 | — | 0480-tools-1.js |
| prSteps | 32161 | 1 | — | 0480-tools-1.js |
| prAsk | 32162 | 6 | — | 0480-tools-1.js |
| prAnswer | 32169 | 8 | — | 0480-tools-1.js |
| prParts | 32178 | 7 | — | 0480-tools-1.js |
| prJudge | 32186 | 23 | — | 0480-tools-1.js |
| prHint | 32210 | 11 | — | 0480-tools-1.js |
| prRedo | 32221 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32222 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32223 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32227 | 2 | — | 0480-tools-1.js |
| prIsIT | 32229 | 1 | — | 0480-tools-1.js |
| prSub | 32230 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32231 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32232 | 76 | — | 0480-tools-1.js |
| prAskIT | 32308 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32334 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32346 | 18 | — | 0480-tools-1.js |
| prHintIT | 32365 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32393 | 32 | — | 0480-tools-1.js |
| itGoName | 32541 | 6 | — | 0490-tools-2.js |
| itGo | 32547 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32552 | 23 | — | 0490-tools-2.js |
| openITIndex | 32575 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32589 | 13 | — | 0490-tools-2.js |
| prPrint | 32602 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32612 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32722 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32806 | 1 | — | 0490-tools-2.js |
| cardOf | 32815 | 1 | — | 0490-tools-2.js |
| levelName | 32816 | 1 | — | 0490-tools-2.js |
| openLearn | 32817 | 30 | — | 0490-tools-2.js |
| cardGraph | 32848 | 34 | — | 0490-tools-2.js |
| cardExample | 32885 | 18 | — | 0490-tools-2.js |
| cardSection | 32903 | 1 | — | 0490-tools-2.js |
| symLearned | 32920 | 1 | — | 0490-tools-2.js |
| symDictInto | 32921 | 26 | — | 0490-tools-2.js |
| symExample | 32949 | 5 | — | 0490-tools-2.js |
| symSlider | 32955 | 25 | — | 0490-tools-2.js |
| openSymCard | 32981 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33008 | 33 | — | 0490-tools-2.js |
| openCard | 33042 | 34 | — | 0490-tools-2.js |
| autoArgs | 33077 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33087 | 27 | — | 0490-tools-2.js |
| keyWhere | 33118 | 8 | — | 0490-tools-2.js |
| howShown | 33126 | 1 | — | 0490-tools-2.js |
| howGo | 33127 | 1 | — | 0490-tools-2.js |
| howRow | 33128 | 9 | — | 0490-tools-2.js |
| cardForLine | 33138 | 24 | — | 0490-tools-2.js |
| cardKeys | 33163 | 1 | — | 0490-tools-2.js |
| cardHow | 33168 | 7 | — | 0490-tools-2.js |
| lsE | 33176 | 1 | — | 0490-tools-2.js |
| lsS | 33177 | 1 | — | 0490-tools-2.js |
| lessonFill | 33188 | 10 | — | 0490-tools-2.js |
| prHow | 33199 | 1 | — | 0490-tools-2.js |
| unitSheet | 33202 | 10 | — | 0490-tools-2.js |
| newestLine | 33215 | 1 | — | 0490-tools-2.js |
| openToolId | 33216 | 1 | — | 0490-tools-2.js |
| open3dTry | 33217 | 7 | — | 0490-tools-2.js |
| needLine | 33224 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33225 | 36 | — | 0490-tools-2.js |
| openAppCard | 33261 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33280 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33285 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33293 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33305 | 8 | — | 0500-lists.js |
| openLists | 33313 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33323 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33382 | 2 | — | 0510-result-actions.js |
| copyActs | 33384 | 1 | — | 0510-result-actions.js |
| valueSheet | 33385 | 6 | — | 0510-result-actions.js |
| resultSheet | 33393 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33407 | 7 | — | 0510-result-actions.js |
| keepResult | 33419 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33586 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33788 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33824 | 10 | — | 0520-settings.js |
| fitBar | 33840 | 8 | — | 0520-settings.js |
| fitEntry | 33858 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33874 | 10 | — | 0520-settings.js |
| precisionSheet | 33885 | 14 | — | 0520-settings.js |
| cycle | 33899 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33925 | 5 | — | 0530-about.js |
| shareApp | 33931 | 6 | — | 0530-about.js |
| sendFeedback | 33939 | 9 | — | 0530-about.js |
| openAbout | 33948 | 51 | — | 0530-about.js |
| loadLicenses | 34000 | 10 | — | 0530-about.js |
| openLicenses | 34010 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34040 | 1 | — | 0540-pro.js |
| proPrompt | 34046 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34083 | 5 | — | 0540-pro.js |
| openTerms | 34091 | 1 | — | 0540-pro.js |
| cautionLine | 34097 | 4 | — | 0540-pro.js |
| joinSentences | 34102 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34107 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34119 | 1 | — | 0540-pro.js |
| PRO_LINE | 34121 | 24 | — | 0540-pro.js |
| PRO_INFO | 34146 | 32 | — | 0540-pro.js |
| proFeatures | 34182 | 7 | — | 0540-pro.js |
| proIco | 34212 | 6 | — | 0540-pro.js |
| freeFeatures | 34219 | 6 | — | 0540-pro.js |
| openPro | 34225 | 7 | — | 0540-pro.js |
| proStrip | 34236 | 18 | — | 0540-pro.js |
| fillPro | 34254 | 78 | — | 0540-pro.js |
| buyPro | 34332 | 4 | — | 0540-pro.js |
| restorePro | 34336 | 5 | — | 0540-pro.js |
| proChanged | 34342 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34358 | 30 | — | 0550-export.js |
| plainNumber | 34393 | 4 | — | 0550-export.js |
| clearHistImport | 34405 | 4 | histImport | 0550-export.js |
| importHistory | 34409 | 6 | histImport | 0550-export.js |
| csvContext | 34430 | 6 | — | 0550-export.js |
| readContext | 34436 | 13 | — | 0550-export.js |
| mapSnapshot | 34449 | 1 | — | 0550-export.js |
| fitFormOk | 34454 | 1 | — | 0550-export.js |
| histArith | 34460 | 28 | — | 0550-export.js |
| histValueOk | 34488 | 1 | — | 0550-export.js |
| histDec | 34496 | 1 | — | 0550-export.js |
| histKindCell | 34504 | 1 | — | 0550-export.js |
| histValueCell | 34511 | 1 | — | 0550-export.js |
| histSolFits | 34514 | 9 | — | 0550-export.js |
| histValueFits | 34526 | 21 | — | 0550-export.js |
| histToolFromFile | 34551 | 15 | — | 0550-export.js |
| histKeyExpr | 34567 | 1 | — | 0550-export.js |
| histFromComma | 34569 | 7 | — | 0550-export.js |
| histFromFile | 34580 | 6 | — | 0550-export.js |
| histExprFromFile | 34589 | 4 | — | 0550-export.js |
| histMinute | 34595 | 1 | — | 0550-export.js |
| histFileSame | 34608 | 23 | — | 0550-export.js |
| histAnswerKey | 34634 | 6 | — | 0550-export.js |
| histSameLine | 34643 | 2 | — | 0550-export.js |
| renumberRead | 34649 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34664 | 6 | — | 0550-export.js |
| parseHistoryFile | 34671 | 91 | — | 0550-export.js |
| histCsvKey | 34787 | 1 | — | 0550-export.js |
| readHistoryFile | 34796 | 85 | histPinned | 0550-export.js |
| historyFileText | 34885 | 1 | — | 0550-export.js |
| exportHistory | 34888 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34919 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34924 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34932 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34942 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34948 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34957 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34975 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35005 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35028 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35035 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35070 | 7 | — | 0570-back-pause.js |
| resetKeys | 35081 | 5 | — | 0570-back-pause.js |
| resetSheet | 35086 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35111 | 12 | — | 0570-back-pause.js |
| undoReady | 35125 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35129 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35131 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35134 | 7 | — | 0570-back-pause.js |
| resetAll | 35141 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35171 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35177 | 10 | — | 0570-back-pause.js |
| resetUndo | 35187 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35247 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35256 | 4 | — | 0570-back-pause.js |
| plainObj | 35260 | 1 | — | 0570-back-pause.js |
| keptInner | 35262 | 1 | — | 0570-back-pause.js |
| nameOk | 35264 | 1 | — | 0570-back-pause.js |
| textOk | 35265 | 1 | — | 0570-back-pause.js |
| defVarOk | 35266 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35267 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35270 | 2 | — | 0570-back-pause.js |
| backupValue | 35273 | 53 | — | 0570-back-pause.js |
| backupCheck | 35329 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35378 | 4 | — | 0570-back-pause.js |
| utf8Size | 35403 | 10 | — | 0570-back-pause.js |
| megabytes | 35413 | 1 | — | 0570-back-pause.js |
| groupedInt | 35414 | 1 | — | 0570-back-pause.js |
| backupOver | 35416 | 35 | — | 0570-back-pause.js |
| backupData | 35452 | 23 | — | 0570-back-pause.js |
| backupExport | 35475 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35512 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35526 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35544 | 13 | — | 0570-back-pause.js |
| backupArrived | 35558 | 7 | — | 0570-back-pause.js |
| backupSheet | 35566 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35596 | 12 | — | 0570-back-pause.js |
| backupApply | 35608 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35656 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35657 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35690 | 3 | — | 0580-boot.js |
| activeSkin | 35693 | 1 | — | 0580-boot.js |
| skinFace | 35695 | 6 | — | 0580-boot.js |
| openSettingAt | 35702 | 8 | — | 0580-boot.js |
| openThemes | 35711 | 5 | — | 0580-boot.js |
| closeSkinTip | 35721 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35722 | 21 | skinTip | 0580-boot.js |
| tellBars | 35746 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35756 | 7 | — | 0580-boot.js |
| addKeyHint | 35764 | 4 | — | 0580-boot.js |
| syncKeyHints | 35768 | 6 | — | 0580-boot.js |
| fitKeyHints | 35776 | 13 | — | 0580-boot.js |
| applyTheme | 35790 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35821 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35845 | 20 | — | 0580-boot.js |
| chooseLanguage | 35868 | 5 | — | 0580-boot.js |
| langAutoLabel | 35874 | 5 | — | 0580-boot.js |
| langAutoNote | 35879 | 1 | — | 0580-boot.js |
| setLanguage | 35880 | 25 | — | 0580-boot.js |
| boot | 35929 | 28 | — | 0580-boot.js |
| startupMark | 35962 | 8 | — | 0580-boot.js |
| startEngine | 35970 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
