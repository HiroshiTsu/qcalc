# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,686、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22103 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29821 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28882 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23476 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21847 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4932 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26742 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24893 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15680 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33247 | 202 | settings | 0520-settings.js |
| liquidPaint | 20933 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24113 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8524 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12893 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31525 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19927 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18261 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19020 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15903 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20725 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30555 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28488 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25198 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31283 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16467 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10734 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15427 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15182 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13550 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20399 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10882 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1406 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2396 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26972 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1304 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10257 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1413 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1902 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2137 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25371 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7681 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2361 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25499 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28761 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1410 | 45 | 2 | keepLine, releaseKept |
| histSel | 1386 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1415 | 7 | 2 | liveCell, liveCellOff |
| page | 1697 | 7 | 2 | setPage, settingsChanged |
| sugData | 11759 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35314 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1386 | 4 | 2 | closeNews, showNews |
| memory | 1388 | 4 | 2 | memAdd, memOp |
| fromBand | 1416 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4909 | 3 | 2 | commit, commitWork |
| stopping | 4909 | 3 | 2 | commit, commitWork |
| skinTip | 35379 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1386 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1415 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1486 | 2 | 2 | autoFold, foldKeys |
| refitT | 588 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 652 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1386 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1414 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4909 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11221 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11759 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11759 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34043 | 1 | 2 | clearHistImport, importHistory |
| S | 620 | 79 | 1 | openSettings |
| NF | 691 | 46 | 1 | applyNumFmt |
| commaMode | 691 | 36 | 1 | applyNumFmt |
| engineReady | 2964 | 11 | 1 | startEngine |
| ansNos | 1321 | 8 | 1 | setAnsNos |
| PRO | 897 | 6 | 1 | proChanged |
| keysFolded | 1946 | 6 | 1 | foldKeys |
| dualKeys | 1902 | 5 | 1 | applyDualKeys |
| histTouching | 1429 | 4 | 1 | histTouchEnd |
| rpnKeys | 1855 | 4 | 1 | buildKeypad |
| digitsSeen | 26187 | 4 | 1 | digitsMark |
| histReveal | 1419 | 3 | 1 | revealHistLine |
| pinch | 1546 | 3 | 1 | bindPinch |
| olderJob | 7681 | 3 | 1 | renderHistory |
| engineName | 33550 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1414 | 2 | 1 | showPreview |
| progEl | 2074 | 2 | 1 | progBand |
| previewTimer | 2964 | 2 | 1 | exprChanged |
| busyTimer | 4909 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 566 | 1 | — | 0040-settings.js |
| clampText | 567 | 1 | — | 0040-settings.js |
| textFactor | 568 | 1 | — | 0040-settings.js |
| textScale | 569 | 1 | — | 0040-settings.js |
| histScale | 570 | 1 | — | 0040-settings.js |
| wrapMode | 578 | 1 | — | 0040-settings.js |
| wrapChars | 579 | 1 | — | 0040-settings.js |
| applyWrap | 580 | 5 | — | 0040-settings.js |
| applyTextSize | 589 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 605 | 5 | refitT | 0040-settings.js |
| setTextFactor | 612 | 8 | — | 0040-settings.js |
| saveSettings | 653 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 673 | 4 | — | 0050-number-format.js |
| localeFormat | 680 | 11 | — | 0050-number-format.js |
| groupLike | 698 | 14 | — | 0050-number-format.js |
| applyNumFmt | 713 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 732 | 13 | — | 0050-number-format.js |
| isDigit | 745 | 1 | — | 0050-number-format.js |
| ungroupDots | 751 | 4 | — | 0050-number-format.js |
| toInternal | 755 | 10 | — | 0050-number-format.js |
| toDisplay | 766 | 8 | — | 0050-number-format.js |
| mathSource | 777 | 13 | — | 0050-number-format.js |
| commaMath | 791 | 17 | — | 0050-number-format.js |
| decSign | 809 | 1 | — | 0050-number-format.js |
| digitSpaces | 821 | 20 | — | 0050-number-format.js |
| groupedRun | 844 | 11 | — | 0050-number-format.js |
| formatProblem | 856 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 898 | 8 | — | 0060-pro.js |
| proOffered | 906 | 1 | — | 0060-pro.js |
| hasPro | 907 | 1 | — | 0060-pro.js |
| proGate | 978 | 6 | — | 0060-pro.js |
| maxPrecision | 984 | 1 | — | 0060-pro.js |
| try3dLeft | 994 | 4 | — | 0060-pro.js |
| can3d | 998 | 1 | — | 0060-pro.js |
| may3d | 1000 | 1 | — | 0060-pro.js |
| open3dOk | 1002 | 6 | — | 0060-pro.js |
| startTry3d | 1008 | 6 | — | 0060-pro.js |
| endTry3d | 1015 | 7 | — | 0060-pro.js |
| showTry3d | 1022 | 1 | — | 0060-pro.js |
| trycadLeft | 1027 | 1 | — | 0060-pro.js |
| trycadMark | 1031 | 1 | — | 0060-pro.js |
| trycadWasOn | 1032 | 1 | — | 0060-pro.js |
| cadOk | 1033 | 12 | — | 0060-pro.js |
| endTrycad | 1045 | 6 | — | 0060-pro.js |
| left3d | 1053 | 6 | — | 0060-pro.js |
| reviewApi | 1083 | 4 | — | 0060-pro.js |
| reviewRec | 1087 | 1 | — | 0060-pro.js |
| installTime | 1095 | 6 | — | 0060-pro.js |
| reviewWhy | 1102 | 17 | — | 0060-pro.js |
| reviewMoment | 1120 | 6 | — | 0060-pro.js |
| askReview | 1126 | 6 | — | 0060-pro.js |
| reviewNote | 1132 | 1 | — | 0060-pro.js |
| noteUse | 1138 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1143 | 8 | — | 0060-pro.js |
| reviewDone | 1152 | 7 | — | 0060-pro.js |
| decimalsOnly | 1166 | 1 | — | 0060-pro.js |
| optsFor | 1167 | 4 | — | 0060-pro.js |
| addNotes | 1174 | 4 | — | 0060-pro.js |
| exactBeside | 1181 | 4 | — | 0060-pro.js |
| plainerForms | 1185 | 16 | — | 0060-pro.js |
| engineOpts | 1201 | 7 | — | 0060-pro.js |
| timeLimit | 1211 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1229 | 14 | — | 0070-history.js |
| histLineCheck | 1269 | 16 | — | 0070-history.js |
| validAnsNo | 1285 | 1 | — | 0070-history.js |
| histNoOf | 1303 | 1 | — | 0070-history.js |
| numberLines | 1306 | 6 | histNo | 0070-history.js |
| ansSkip | 1320 | 1 | — | 0070-history.js |
| setAnsNos | 1329 | 4 | ansNos | 0070-history.js |
| ansOf | 1335 | 13 | — | 0070-history.js |
| ansFollowHistory | 1350 | 12 | — | 0070-history.js |
| ansNowIndex | 1363 | 6 | — | 0070-history.js |
| saveHistoryNow | 1376 | 1 | — | 0070-history.js |
| trimHistory | 1379 | 6 | — | 0070-history.js |
| clip | 1391 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1440 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1446 | 1 | — | 0080-elements-1.js |
| histUser | 1447 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1448 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1474 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1489 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1500 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1522 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1528 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1547 | 1 | — | 0080-elements-1.js |
| pinchApply | 1550 | 9 | — | 0080-elements-1.js |
| freezeLong | 1563 | 9 | — | 0080-elements-1.js |
| thawLong | 1572 | 1 | — | 0080-elements-1.js |
| bindPinch | 1573 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1683 | 1 | — | 0080-elements-1.js |
| makeKey | 1722 | 44 | — | 0080-elements-1.js |
| bindPress | 1769 | 26 | — | 0080-elements-1.js |
| openVarPop | 1798 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1812 | 1 | — | 0080-elements-1.js |
| symPage | 1816 | 22 | — | 0080-elements-1.js |
| symFields | 1839 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1856 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1904 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1927 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1928 | 12 | — | 0080-elements-1.js |
| foldKeys | 1947 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1963 | 35 | — | 0080-elements-1.js |
| setPage | 1998 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2011 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2024 | 9 | — | 0080-elements-1.js |
| progOn | 2044 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2045 | 4 | — | 0080-elements-1.js |
| progType | 2050 | 7 | — | 0080-elements-1.js |
| progInt | 2058 | 5 | — | 0080-elements-1.js |
| progParts | 2063 | 11 | — | 0080-elements-1.js |
| progBand | 2075 | 10 | progEl | 0080-elements-1.js |
| progSave | 2085 | 1 | — | 0080-elements-1.js |
| rpnClean | 2101 | 9 | — | 0080-elements-1.js |
| rpnItem | 2111 | 8 | — | 0080-elements-1.js |
| rpnLine | 2120 | 1 | — | 0080-elements-1.js |
| rpnFill | 2122 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2129 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2136 | 1 | — | 0080-elements-1.js |
| rpnSave | 2138 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2139 | 1 | — | 0080-elements-1.js |
| rpnKey | 2143 | 7 | — | 0080-elements-1.js |
| rpnArg | 2153 | 14 | — | 0080-elements-1.js |
| rpnWork | 2170 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2180 | 1 | — | 0080-elements-1.js |
| rpnTake | 2181 | 15 | — | 0080-elements-1.js |
| rpnOp | 2196 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2221 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2232 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2243 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2249 | 7 | — | 0080-elements-1.js |
| rpnShown | 2260 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2273 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2304 | 6 | — | 0080-elements-1.js |
| progRefresh | 2311 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2316 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2362 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2367 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2385 | 8 | — | 0080-elements-1.js |
| tgt | 2397 | 1 | — | 0080-elements-1.js |
| targetChanged | 2398 | 1 | — | 0080-elements-1.js |
| boxSelected | 2400 | 1 | — | 0080-elements-1.js |
| insert | 2401 | 32 | — | 0080-elements-1.js |
| naturalKey | 2438 | 17 | — | 0080-elements-1.js |
| naturalMove | 2457 | 11 | — | 0080-elements-1.js |
| mlOn | 2475 | 1 | — | 0080-elements-1.js |
| mlLoad | 2476 | 10 | — | 0080-elements-1.js |
| mlSetup | 2487 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2516 | 1 | — | 0080-elements-1.js |
| mlFromField | 2519 | 12 | — | 0080-elements-1.js |
| mlChanged | 2532 | 12 | — | 0080-elements-1.js |
| mlTidy | 2547 | 5 | — | 0080-elements-1.js |
| mlWords | 2553 | 5 | — | 0080-elements-1.js |
| mlTeX | 2563 | 15 | — | 0080-elements-1.js |
| mlInsert | 2579 | 11 | — | 0080-elements-1.js |
| mlAction | 2591 | 9 | — | 0080-elements-1.js |
| action | 2600 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2690 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2808 | 14 | — | 0080-elements-1.js |
| autosize | 2822 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2844 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2851 | 15 | — | 0080-elements-1.js |
| revealX | 2866 | 15 | — | 0080-elements-1.js |
| focusExpr | 2881 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2899 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2931 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2947 | 7 | — | 0090-elements-2.js |
| normalizeField | 2954 | 7 | — | 0090-elements-2.js |
| noteField | 2971 | 9 | — | 0090-elements-2.js |
| stepField | 2980 | 13 | — | 0090-elements-2.js |
| syncTyping | 2995 | 1 | — | 0090-elements-2.js |
| exprChanged | 2996 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3017 | 1 | — | 0090-elements-2.js |
| updateMathView | 3021 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3051 | 8 | — | 0090-elements-2.js |
| mathMarks | 3062 | 9 | — | 0090-elements-2.js |
| naturalSource | 3074 | 8 | — | 0090-elements-2.js |
| revealAt | 3082 | 10 | — | 0090-elements-2.js |
| revealIn | 3093 | 5 | — | 0090-elements-2.js |
| inputNotes | 3127 | 72 | — | 0090-elements-2.js |
| withNotes | 3200 | 10 | — | 0090-elements-2.js |
| previewFor | 3212 | 25 | — | 0090-elements-2.js |
| runPreview | 3237 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3274 | 16 | — | 0090-elements-2.js |
| shownText | 3291 | 6 | — | 0090-elements-2.js |
| displayResult | 3297 | 6 | — | 0090-elements-2.js |
| copyResultText | 3305 | 5 | — | 0090-elements-2.js |
| latexOf | 3313 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3347 | 20 | — | 0090-elements-2.js |
| ungroupText | 3369 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3375 | 4 | — | 0090-elements-2.js |
| resultText | 3379 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3390 | 40 | — | 0090-elements-2.js |
| supText | 3443 | 1 | — | 0090-elements-2.js |
| topApprox | 3445 | 13 | — | 0090-elements-2.js |
| resultLines | 3459 | 7 | — | 0090-elements-2.js |
| hasUnits | 3467 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3472 | 7 | — | 0090-elements-2.js |
| numberNodes | 3482 | 41 | — | 0090-elements-2.js |
| plainInto | 3524 | 13 | — | 0090-elements-2.js |
| groupText | 3543 | 14 | — | 0090-elements-2.js |
| mathWords | 3561 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3625 | 8 | — | 0090-elements-2.js |
| mjLoad | 3639 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3659 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3696 | 7 | — | 0090-elements-2.js |
| showResult | 3703 | 20 | — | 0090-elements-2.js |
| fitLines | 3725 | 27 | — | 0090-elements-2.js |
| mathResult | 3758 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3898 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3899 | 6 | — | 0090-elements-2.js |
| endsOpen | 3906 | 1 | — | 0090-elements-2.js |
| localMessage | 3907 | 13 | — | 0090-elements-2.js |
| sayable | 3928 | 1 | — | 0090-elements-2.js |
| POLE | 3929 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3930 | 1 | — | 0090-elements-2.js |
| typedCall | 3932 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3943 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3956 | 1 | — | 0100-giac-1.js |
| casKind | 3957 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3976 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3988 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3998 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4008 | 10 | — | 0100-giac-1.js |
| casHint | 4020 | 13 | — | 0100-giac-1.js |
| casLoad | 4036 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4040 | 9 | — | 0100-giac-1.js |
| casFailText | 4051 | 1 | — | 0100-giac-1.js |
| casPlain | 4058 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4059 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4064 | 6 | — | 0100-giac-1.js |
| casSame | 4071 | 5 | — | 0100-giac-1.js |
| casNum | 4092 | 6 | — | 0100-giac-1.js |
| casClose | 4100 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4105 | 1 | — | 0100-giac-1.js |
| listOf | 4106 | 1 | — | 0100-giac-1.js |
| casCheck | 4107 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4215 | 5 | — | 0100-giac-1.js |
| casDefinite | 4225 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4277 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4309 | 23 | — | 0100-giac-1.js |
| topSplit | 4333 | 9 | — | 0100-giac-1.js |
| casAngled | 4348 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4354 | 12 | — | 0100-giac-1.js |
| casTry | 4366 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4501 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4520 | 65 | — | 0100-giac-1.js |
| topArgs | 4586 | 10 | — | 0100-giac-1.js |
| engineForm | 4600 | 77 | — | 0100-giac-1.js |
| exactAgain | 4688 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4699 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4736 | 15 | — | 0100-giac-1.js |
| quantityName | 4751 | 1 | — | 0100-giac-1.js |
| dimText | 4753 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4765 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4770 | 25 | — | 0100-giac-1.js |
| showPreview | 4803 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4815 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4816 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4817 | 36 | — | 0100-giac-1.js |
| inchHint | 4856 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4867 | 1 | — | 0100-giac-1.js |
| symbolNote | 4870 | 20 | — | 0100-giac-1.js |
| inchNote | 4890 | 11 | — | 0100-giac-1.js |
| cutMessage | 4902 | 6 | — | 0100-giac-1.js |
| commit | 4920 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4932 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5197 | 1 | — | 0100-giac-1.js |
| keptStale | 5198 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5200 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5204 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5211 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5255 | 19 | — | 0100-giac-1.js |
| releaseKept | 5276 | 31 | kept | 0100-giac-1.js |
| keptCut | 5312 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5360 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5383 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5393 | 16 | — | 0100-giac-1.js |
| definitionMade | 5409 | 27 | — | 0100-giac-1.js |
| setInput | 5436 | 8 | — | 0100-giac-1.js |
| ansResolved | 5450 | 13 | — | 0110-giac-2.js |
| ansAgain | 5468 | 22 | ansLater | 0110-giac-2.js |
| announce | 5513 | 7 | — | 0110-giac-2.js |
| formBoxes | 5546 | 1 | — | 0110-giac-2.js |
| cfRow | 5548 | 1 | — | 0110-giac-2.js |
| cfCol | 5549 | 1 | — | 0110-giac-2.js |
| cfOp | 5550 | 1 | — | 0110-giac-2.js |
| cfBig | 5551 | 1 | — | 0110-giac-2.js |
| cfT | 5552 | 1 | — | 0110-giac-2.js |
| cfLbl | 5553 | 1 | — | 0110-giac-2.js |
| textWidth | 5653 | 1 | — | 0110-giac-2.js |
| cfTeX | 5655 | 1 | — | 0110-giac-2.js |
| renderTeX | 5656 | 4 | — | 0110-giac-2.js |
| scanBox | 5664 | 11 | — | 0110-giac-2.js |
| boxText | 5676 | 5 | — | 0110-giac-2.js |
| isName | 5681 | 1 | — | 0110-giac-2.js |
| asUnknown | 5684 | 5 | — | 0110-giac-2.js |
| formUnknown | 5692 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5694 | 9 | — | 0110-giac-2.js |
| formVar | 5704 | 5 | — | 0110-giac-2.js |
| formValue | 5709 | 10 | — | 0110-giac-2.js |
| eqNames | 5720 | 4 | — | 0110-giac-2.js |
| countEq | 5724 | 1 | — | 0110-giac-2.js |
| formProblems | 5726 | 36 | — | 0110-giac-2.js |
| formMissing | 5763 | 9 | — | 0110-giac-2.js |
| openForm | 5773 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5894 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5956 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5980 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6030 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6034 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6069 | 7 | — | 0110-giac-2.js |
| showCellPos | 6076 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6081 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6109 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6119 | 1 | — | 0110-giac-2.js |
| buildEquations | 6120 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6154 | 2 | — | 0110-giac-2.js |
| removeEquation | 6156 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6167 | 6 | — | 0110-giac-2.js |
| eqSide | 6174 | 5 | — | 0110-giac-2.js |
| solveExpr | 6179 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6193 | 4 | — | 0110-giac-2.js |
| closeForm | 6197 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6209 | 4 | — | 0110-giac-2.js |
| focusBox | 6216 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6225 | 11 | — | 0110-giac-2.js |
| formEnter | 6239 | 17 | — | 0110-giac-2.js |
| formChanged | 6256 | 63 | — | 0110-giac-2.js |
| revealResult | 6323 | 14 | — | 0110-giac-2.js |
| formInsert | 6338 | 17 | — | 0110-giac-2.js |
| formCalculate | 6355 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6380 | 8 | — | 0110-giac-2.js |
| formRestore | 6388 | 8 | — | 0110-giac-2.js |
| formRemember | 6397 | 19 | — | 0110-giac-2.js |
| keepDraft | 6419 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6424 | 5 | — | 0110-giac-2.js |
| formStep | 6430 | 14 | — | 0110-giac-2.js |
| formClear | 6444 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6455 | 23 | — | 0110-giac-2.js |
| matrixCells | 6479 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6489 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6502 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6519 | 11 | — | 0110-giac-2.js |
| pasteValue | 6532 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6540 | 10 | — | 0110-giac-2.js |
| pastedValues | 6551 | 12 | — | 0110-giac-2.js |
| pasteText | 6565 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6571 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6638 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6647 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6676 | 27 | — | 0110-giac-2.js |
| parseBlock | 6703 | 17 | — | 0110-giac-2.js |
| formPaste | 6720 | 42 | — | 0110-giac-2.js |
| splitTop | 6764 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6775 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6818 | 8 | — | 0110-giac-2.js |
| hasX | 6832 | 1 | — | 0110-giac-2.js |
| hasVar | 6833 | 1 | — | 0110-giac-2.js |
| r6 | 6834 | 1 | — | 0110-giac-2.js |
| eqVars | 6835 | 4 | — | 0110-giac-2.js |
| formGraphable | 6839 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6859 | 11 | — | 0110-giac-2.js |
| around | 6870 | 1 | — | 0110-giac-2.js |
| pairText | 6871 | 1 | — | 0110-giac-2.js |
| formGraph | 6872 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6956 | 11 | — | 0120-giac-3.js |
| plotSystem | 6968 | 15 | — | 0120-giac-3.js |
| matrixRows | 6994 | 15 | — | 0120-giac-3.js |
| graphRoute | 7009 | 32 | — | 0120-giac-3.js |
| graphOf | 7041 | 23 | — | 0120-giac-3.js |
| graphLabel | 7065 | 2 | — | 0120-giac-3.js |
| plottable | 7072 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7081 | 1 | — | 0120-giac-3.js |
| beforeClose | 7083 | 4 | — | 0120-giac-3.js |
| selectBox | 7089 | 17 | — | 0120-giac-3.js |
| firstPart | 7108 | 5 | — | 0120-giac-3.js |
| referenceParts | 7124 | 5 | — | 0120-giac-3.js |
| referenceText | 7129 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7130 | 1 | — | 0120-giac-3.js |
| lineRefs | 7131 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7132 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7154 | 18 | — | 0120-giac-3.js |
| insertText | 7175 | 7 | — | 0120-giac-3.js |
| wrapValue | 7182 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7196 | 7 | — | 0120-giac-3.js |
| roundHowText | 7204 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7210 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7235 | 4 | — | 0120-giac-3.js |
| halfUlp | 7240 | 5 | — | 0120-giac-3.js |
| keptValue | 7252 | 7 | — | 0120-giac-3.js |
| applyUnc | 7261 | 10 | — | 0120-giac-3.js |
| settlePM | 7275 | 1 | — | 0120-giac-3.js |
| settleUnc | 7280 | 21 | — | 0120-giac-3.js |
| pmRight | 7319 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7320 | 1 | — | 0120-giac-3.js |
| lossKind | 7321 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7336 | 1 | — | 0120-giac-3.js |
| lossFound | 7339 | 17 | — | 0120-giac-3.js |
| settleLoss | 7358 | 31 | — | 0120-giac-3.js |
| lossPreview | 7391 | 6 | — | 0120-giac-3.js |
| decParts | 7399 | 6 | — | 0120-giac-3.js |
| sigDigits | 7406 | 1 | — | 0120-giac-3.js |
| roundSig | 7408 | 12 | — | 0120-giac-3.js |
| decAgree | 7421 | 7 | — | 0120-giac-3.js |
| curPrecision | 7429 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7433 | 1 | — | 0120-giac-3.js |
| ansBack | 7449 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7468 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7471 | 1 | — | 0120-giac-3.js |
| bigTried | 7472 | 1 | — | 0120-giac-3.js |
| hpGet | 7473 | 1 | — | 0120-giac-3.js |
| selUnc | 7477 | 5 | — | 0120-giac-3.js |
| lineUsable | 7483 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7485 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7489 | 5 | — | 0120-giac-3.js |
| refApprox | 7495 | 10 | — | 0120-giac-3.js |
| refineRefs | 7509 | 30 | — | 0120-giac-3.js |
| lineAgain | 7544 | 1 | — | 0120-giac-3.js |
| bigExact | 7545 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7587 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7599 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7605 | 4 | — | 0120-giac-3.js |
| insertResult | 7610 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7648 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7657 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7659 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7665 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7666 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7674 | 1 | — | 0120-giac-3.js |
| renderHistory | 7682 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7721 | 4 | — | 0120-giac-3.js |
| drawOlder | 7725 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7740 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7744 | 12 | — | 0120-giac-3.js |
| historyItem | 7757 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7820 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7846 | 16 | — | 0120-giac-3.js |
| oneItems | 7867 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7868 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7869 | 11 | — | 0120-giac-3.js |
| oneLines | 7880 | 14 | — | 0120-giac-3.js |
| edgeFade | 7896 | 6 | — | 0120-giac-3.js |
| fadeSel | 7906 | 1 | — | 0120-giac-3.js |
| fadesIn | 7907 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7920 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7929 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7955 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8006 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8007 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8015 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8049 | 89 | — | 0120-giac-3.js |
| functionOfX | 8141 | 8 | — | 0120-giac-3.js |
| outerParens | 8150 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8169 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8228 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8238 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8248 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8261 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8265 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8277 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8288 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8291 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8311 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8317 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8318 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8325 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8352 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8372 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8482 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8524 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8713 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8778 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8810 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8830 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9942 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9954 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9977 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9980 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9984 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10001 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10002 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10014 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10025 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10087 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10126 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10241 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10283 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10290 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10291 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10304 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10305 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10306 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10312 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10338 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10346 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10412 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10454 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10463 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10472 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10481 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10491 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10505 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10521 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10526 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10538 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10539 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10540 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10541 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10542 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10546 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10549 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10560 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10561 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10576 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10590 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10591 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10593 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10628 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10644 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10662 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10663 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10674 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10687 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10721 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10734 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10874 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10883 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10900 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10909 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10930 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10936 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10957 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10963 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10973 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10988 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11020 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11025 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11064 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11083 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11127 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11194 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11202 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11222 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11227 | 14 | — | 0160-examples.js |
| runStarter | 11241 | 6 | nextOpts | 0160-examples.js |
| useExample | 11389 | 5 | — | 0160-examples.js |
| openExamples | 11394 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11428 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11463 | 7 | — | 0170-catalogs.js |
| catName | 11507 | 1 | — | 0170-catalogs.js |
| openCatalog | 11626 | 73 | — | 0170-catalogs.js |
| catalogRow | 11699 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11732 | 11 | — | 0170-catalogs.js |
| useItem | 11743 | 5 | — | 0170-catalogs.js |
| unitText | 11785 | 5 | — | 0170-catalogs.js |
| loadSugData | 11790 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11797 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11825 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11841 | 15 | — | 0170-catalogs.js |
| unitsIn | 11858 | 14 | — | 0170-catalogs.js |
| unitNote | 11872 | 1 | — | 0170-catalogs.js |
| conversionChips | 11874 | 13 | — | 0170-catalogs.js |
| nameChips | 11889 | 40 | — | 0170-catalogs.js |
| unitCategory | 11930 | 4 | — | 0170-catalogs.js |
| showSuggest | 11934 | 11 | — | 0170-catalogs.js |
| applySuggest | 11946 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11967 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12007 | 62 | — | 0170-catalogs.js |
| argContext | 12074 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12092 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12127 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12155 | 1 | — | 0180-plot.js |
| topParts | 12157 | 12 | — | 0180-plot.js |
| topEquals | 12170 | 9 | — | 0180-plot.js |
| lineItems | 12182 | 28 | — | 0180-plot.js |
| equal2dKey | 12214 | 1 | — | 0180-plot.js |
| equal2dFor | 12215 | 9 | — | 0180-plot.js |
| plotItems | 12224 | 7 | — | 0180-plot.js |
| itemDefines | 12234 | 1 | — | 0180-plot.js |
| boxKind | 12247 | 1 | — | 0180-plot.js |
| tRange | 12249 | 1 | — | 0180-plot.js |
| sampleCurve | 12251 | 27 | — | 0180-plot.js |
| marchCells | 12280 | 48 | — | 0180-plot.js |
| gridAxis | 12328 | 1 | — | 0180-plot.js |
| computeImplicit | 12330 | 45 | — | 0180-plot.js |
| implicitWindow | 12376 | 8 | — | 0180-plot.js |
| shownExpr | 12387 | 1 | — | 0180-plot.js |
| setItems | 12388 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12428 | 1 | — | 0190-sliders.js |
| sliderLetters | 12430 | 13 | — | 0190-sliders.js |
| withSliders | 12444 | 4 | — | 0190-sliders.js |
| sliderOf | 12451 | 9 | — | 0190-sliders.js |
| sliderSet | 12460 | 5 | — | 0190-sliders.js |
| sliderNum | 12466 | 5 | — | 0190-sliders.js |
| sliderValues | 12471 | 5 | — | 0190-sliders.js |
| sliderShown | 12476 | 1 | — | 0190-sliders.js |
| sliderBox | 12479 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12605 | 22 | — | 0190-sliders.js |
| sliderGif | 12629 | 39 | — | 0190-sliders.js |
| frameWithBand | 12669 | 12 | — | 0190-sliders.js |
| closedCurve | 12683 | 6 | — | 0190-sliders.js |
| selfCrossings | 12695 | 35 | — | 0190-sliders.js |
| crossesItself | 12730 | 38 | — | 0190-sliders.js |
| overlapShare | 12771 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12807 | 1 | — | 0190-sliders.js |
| curveValue | 12808 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12822 | 23 | — | 0190-sliders.js |
| computeCurves | 12845 | 9 | — | 0190-sliders.js |
| curvesBox | 12855 | 8 | — | 0190-sliders.js |
| drawCurves | 12863 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12883 | 10 | — | 0190-sliders.js |
| openPlot | 12893 | 189 | — | 0190-sliders.js |
| openPlotWith | 13090 | 30 | — | 0190-sliders.js |
| askEngine | 13126 | 4 | — | 0190-sliders.js |
| numValue | 13134 | 4 | — | 0190-sliders.js |
| exactText | 13139 | 4 | — | 0190-sliders.js |
| applyPending | 13144 | 35 | — | 0190-sliders.js |
| compute | 13179 | 90 | — | 0190-sliders.js |
| autoView | 13269 | 50 | — | 0190-sliders.js |
| ctlRoom | 13320 | 4 | — | 0190-sliders.js |
| withoutRoom | 13325 | 5 | — | 0190-sliders.js |
| gifRoom | 13331 | 5 | — | 0190-sliders.js |
| niceStep | 13336 | 6 | — | 0190-sliders.js |
| engineNum | 13343 | 3 | — | 0190-sliders.js |
| fmt | 13347 | 7 | — | 0190-sliders.js |
| gridValues | 13356 | 8 | — | 0190-sliders.js |
| viewOk | 13365 | 4 | — | 0190-sliders.js |
| draw | 13369 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13480 | 27 | — | 0190-sliders.js |
| shortValue | 13509 | 10 | — | 0190-sliders.js |
| zoom | 13519 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13550 | 134 | — | 0190-sliders.js |
| showPoint | 13684 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13710 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13759 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13760 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13765 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13781 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13785 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13786 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13801 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13827 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13834 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13849 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13890 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13895 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13897 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13906 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13917 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13928 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13939 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13963 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13976 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13997 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14004 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14011 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14030 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14050 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14063 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14090 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14092 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14097 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14110 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14120 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14139 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14162 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14168 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14175 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14194 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14220 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14232 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14245 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14252 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14253 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14255 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14256 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14262 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14279 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14306 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14374 | 56 | — | 0230-area.js |
| syncAreaBox | 14431 | 8 | — | 0230-area.js |
| setAreaOpen | 14441 | 11 | — | 0230-area.js |
| revToggled | 14454 | 11 | — | 0230-area.js |
| revFailed | 14473 | 6 | — | 0230-area.js |
| revLit | 14479 | 1 | — | 0230-area.js |
| revTo3d | 14480 | 25 | — | 0230-area.js |
| revHint | 14507 | 5 | — | 0230-area.js |
| revReady | 14514 | 7 | — | 0230-area.js |
| buildShapes | 14525 | 27 | — | 0230-area.js |
| buildShapes2d | 14552 | 1 | — | 0230-area.js |
| drawShape2d | 14555 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14566 | 19 | — | 0230-area.js |
| areaG | 14585 | 1 | — | 0230-area.js |
| areaTyped | 14589 | 1 | — | 0230-area.js |
| areaPairChanged | 14590 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14657 | 16 | — | 0230-area.js |
| findCrossings | 14675 | 32 | — | 0230-area.js |
| niceNumber | 14709 | 14 | — | 0230-area.js |
| short | 14723 | 1 | — | 0230-area.js |
| numberPart | 14725 | 4 | — | 0230-area.js |
| splitRoots | 14730 | 8 | — | 0230-area.js |
| computeArea | 14741 | 10 | — | 0230-area.js |
| areaKey | 14752 | 4 | — | 0230-area.js |
| showAreaMode | 14756 | 7 | — | 0230-area.js |
| setAreaMode | 14763 | 11 | — | 0230-area.js |
| revealArea | 14775 | 9 | — | 0230-area.js |
| computeAreaOnly | 14785 | 72 | — | 0230-area.js |
| numberPartVec | 14857 | 1 | — | 0230-area.js |
| seriesY | 14860 | 11 | — | 0230-area.js |
| drawArea | 14871 | 88 | — | 0230-area.js |
| fmtK | 14960 | 5 | — | 0230-area.js |
| revState | 14966 | 4 | — | 0230-area.js |
| revUndoable | 14970 | 12 | — | 0230-area.js |
| revRestore | 14982 | 7 | — | 0230-area.js |
| revOpen | 14990 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15009 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15010 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15012 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15016 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15026 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15029 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15042 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15076 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15083 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15091 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15111 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15121 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15125 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15180 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15182 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15320 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15347 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15427 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15569 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15601 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15614 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15630 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15631 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15633 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15645 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15658 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15665 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15669 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15680 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15886 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15903 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16069 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16087 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16090 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16114 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16134 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16141 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16166 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16179 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16245 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16359 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16394 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16407 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16436 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16458 | 1 | — | 0260-volume.js |
| shapeTo3d | 16460 | 7 | — | 0260-volume.js |
| buildVolume3d | 16467 | 141 | — | 0260-volume.js |
| volumeAuto | 16610 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16622 | 6 | — | 0260-volume.js |
| drawSphere | 16630 | 25 | — | 0260-volume.js |
| clearVolume | 16656 | 8 | — | 0260-volume.js |
| setVolumeShade | 16666 | 14 | — | 0260-volume.js |
| solidNow | 16688 | 7 | — | 0260-volume.js |
| showSolidValues | 16695 | 17 | — | 0260-volume.js |
| solidRefresh | 16713 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16718 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16725 | 30 | — | 0260-volume.js |
| volumeSetup | 16756 | 10 | — | 0260-volume.js |
| realRegion | 16776 | 9 | — | 0260-volume.js |
| findRealRegion | 16785 | 58 | — | 0260-volume.js |
| signChanges | 16844 | 9 | — | 0260-volume.js |
| polar | 16853 | 1 | — | 0260-volume.js |
| regionExpr | 16856 | 6 | — | 0260-volume.js |
| regionNumeric | 16864 | 10 | — | 0260-volume.js |
| regionDigits | 16875 | 1 | — | 0260-volume.js |
| regionExact | 16881 | 1 | — | 0260-volume.js |
| regionIntegral | 16884 | 9 | — | 0260-volume.js |
| aboutValue | 16894 | 1 | — | 0260-volume.js |
| computeVolume | 16897 | 32 | — | 0260-volume.js |
| encOffer | 16932 | 9 | — | 0260-volume.js |
| computeSurface | 16943 | 64 | — | 0260-volume.js |
| encD | 17030 | 1 | — | 0260-volume.js |
| encGrid | 17032 | 5 | — | 0260-volume.js |
| encParts | 17038 | 22 | — | 0260-volume.js |
| encEdge | 17062 | 14 | — | 0260-volume.js |
| nearSimples | 17077 | 12 | — | 0260-volume.js |
| nearSimple | 17089 | 1 | — | 0260-volume.js |
| shiftSq | 17091 | 1 | — | 0260-volume.js |
| encValues | 17093 | 1 | — | 0260-volume.js |
| encRound | 17095 | 39 | — | 0260-volume.js |
| encRect | 17136 | 33 | — | 0260-volume.js |
| encSum | 17171 | 28 | — | 0260-volume.js |
| encNumeric | 17201 | 6 | — | 0260-volume.js |
| encText | 17208 | 12 | — | 0260-volume.js |
| encExpr | 17222 | 13 | — | 0260-volume.js |
| encIntegral | 17237 | 20 | — | 0260-volume.js |
| encRegion | 17260 | 34 | — | 0260-volume.js |
| computeEnclosed | 17295 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17385 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17386 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17400 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17417 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17419 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17518 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17590 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17607 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17607 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17609 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17616 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17631 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17639 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17645 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17679 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17689 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17700 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17784 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17790 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17808 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17881 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17883 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17892 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17917 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17948 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18014 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18034 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18047 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18058 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18059 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18065 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18115 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18116 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18122 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18146 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18155 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18186 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18193 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18196 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18203 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18221 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18225 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18248 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18255 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18260 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18261 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18438 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18451 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18501 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18509 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18525 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18559 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18577 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18578 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18585 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18591 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18603 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18608 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18623 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18642 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18663 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18713 | 10 | — | 0290-3d-plot-1.js |
| labText | 18724 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18727 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18728 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18739 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18754 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18759 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18778 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18793 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18822 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18824 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18826 | 1 | — | 0290-3d-plot-1.js |
| digits | 18828 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18838 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18842 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18849 | 29 | — | 0290-3d-plot-1.js |
| digText | 18879 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18888 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18890 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18892 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18896 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18908 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18988 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18997 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19013 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19020 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19187 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19214 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19243 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19264 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19276 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19289 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19302 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19362 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19365 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19394 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19472 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19503 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19545 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19591 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19598 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19604 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19613 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19618 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19624 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19625 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19626 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19630 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19631 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19632 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19640 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19692 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19716 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19773 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19803 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19834 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19858 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19865 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19920 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19927 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20138 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20157 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20200 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20203 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20204 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20206 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20210 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20216 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20331 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20379 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20399 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20534 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20547 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20604 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20725 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20890 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20933 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21133 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21154 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21156 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21167 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21186 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21217 | 1 | — | 0310-3d-plot-3.js |
| pp | 21219 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21222 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21229 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21239 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21246 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21284 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21324 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21332 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21339 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21369 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21371 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21378 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21395 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21409 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21484 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21599 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21669 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21698 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21751 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21776 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21835 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21847 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22099 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22103 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22886 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22899 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22920 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22951 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23171 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23172 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23174 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23183 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23184 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23186 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23189 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23190 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23196 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23207 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23208 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23221 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23254 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23266 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23286 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23309 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23333 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23354 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23369 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23389 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23414 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23424 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23447 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23476 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23998 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24004 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24006 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24025 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24083 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24087 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24093 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24101 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24113 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24313 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24316 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24319 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24320 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24321 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24347 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24354 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24366 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24375 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24395 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24418 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24424 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24428 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24447 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24485 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24529 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24563 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24565 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24566 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24572 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24574 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24586 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24599 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24611 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24622 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24641 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24654 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24676 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24683 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24695 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24700 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24745 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24773 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24788 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24825 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24893 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25102 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25127 | 14 | — | 0380-user-definitions.js |
| noteNames | 25142 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25158 | 26 | — | 0380-user-definitions.js |
| renameDef | 25188 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25197 | 1 | — | 0380-user-definitions.js |
| openDefs | 25198 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25345 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25353 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25372 | 9 | — | 0390-exchange-rates.js |
| openRates | 25381 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25415 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25425 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25426 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25435 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25446 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25456 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25500 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25520 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25531 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25544 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25557 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25558 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25593 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25594 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25608 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25629 | 19 | — | 0400-history-search-selection.js |
| valueNumber | 25651 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25659 | 12 | — | 0400-history-search-selection.js |
| selMore | 25671 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25741 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25746 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25757 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25762 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25779 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25788 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25813 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25838 | 12 | — | 0410-memory-keys.js |
| showMemory | 25850 | 6 | — | 0410-memory-keys.js |
| memOp | 25862 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25879 | 3 | — | 0410-memory-keys.js |
| memAdd | 25882 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25932 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25949 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25959 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25965 | 5 | — | 0420-what-is-new.js |
| closeNews | 25972 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25973 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26018 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26041 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26042 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26045 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26056 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26058 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26087 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26097 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26102 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26111 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26161 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26163 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26179 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26188 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26197 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26215 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26237 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26255 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26264 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26281 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26284 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26290 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26299 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26309 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26320 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26343 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26364 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26365 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26379 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26385 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26391 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26406 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26510 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26517 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26545 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26551 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26560 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26567 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26576 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26581 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26586 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26587 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26588 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26597 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26602 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26613 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26620 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26644 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26647 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26664 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26695 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26702 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26705 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26708 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26712 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26723 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26742 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26957 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26975 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26977 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26985 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26988 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26997 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27004 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27011 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27039 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27040 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27044 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27056 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27070 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27132 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27165 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27254 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27267 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27300 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27363 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27365 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27401 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27408 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27410 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27411 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27413 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27413 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27414 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27416 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27418 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27419 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27422 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27426 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27426 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27428 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27429 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27430 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27432 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27434 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27447 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27453 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27457 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27461 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27522 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27532 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27542 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27645 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27720 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27770 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27843 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27883 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27888 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27894 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27952 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27959 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27961 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27981 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27982 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27983 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27985 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27988 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27989 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28035 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28050 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28054 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28060 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28066 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28112 | 1 | — | 0450-conversion.js |
| fuelFrom | 28113 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28116 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28135 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28137 | 5 | — | 0460-statistics-1.js |
| statNum | 28143 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28158 | 5 | — | 0460-statistics-1.js |
| statVal | 28167 | 4 | — | 0460-statistics-1.js |
| statPlain | 28178 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28199 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28211 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28222 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28235 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28242 | 4 | — | 0460-statistics-1.js |
| statMedian | 28252 | 1 | — | 0460-statistics-1.js |
| statSum | 28256 | 5 | — | 0460-statistics-1.js |
| statOne | 28262 | 17 | — | 0460-statistics-1.js |
| allSame | 28282 | 1 | — | 0460-statistics-1.js |
| statLine | 28285 | 17 | — | 0460-statistics-1.js |
| statR2 | 28304 | 10 | — | 0460-statistics-1.js |
| statModels | 28315 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28434 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28444 | 14 | — | 0460-statistics-1.js |
| slipKey | 28486 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28488 | 155 | — | 0460-statistics-1.js |
| importDecode | 28658 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28675 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28696 | 7 | — | 0460-statistics-1.js |
| importParse | 28704 | 33 | — | 0460-statistics-1.js |
| importFailText | 28737 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28748 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28763 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28838 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28862 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28868 | 2 | — | 0460-statistics-1.js |
| noteWord | 28871 | 1 | — | 0460-statistics-1.js |
| noteUses | 28873 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28882 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29533 | 9 | — | 0460-statistics-1.js |
| DISTS | 29543 | 7 | — | 0460-statistics-1.js |
| distCheck | 29552 | 7 | — | 0460-statistics-1.js |
| distPdf | 29560 | 14 | — | 0460-statistics-1.js |
| distMoments | 29592 | 7 | — | 0470-statistics-2.js |
| distRange | 29599 | 8 | — | 0470-statistics-2.js |
| distExpr | 29613 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29630 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29673 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29701 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29717 | 8 | — | 0470-statistics-2.js |
| tickNum | 29725 | 1 | — | 0470-statistics-2.js |
| binStep | 29729 | 10 | — | 0470-statistics-2.js |
| statPoly | 29740 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29761 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29763 | 1 | — | 0470-statistics-2.js |
| statsNow | 29769 | 1 | — | 0470-statistics-2.js |
| statsWith | 29773 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29784 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29807 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29821 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30555 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30918 | 1 | — | 0480-tools-1.js |
| toolMatches | 30919 | 6 | — | 0480-tools-1.js |
| toolTexts | 30930 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30943 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30952 | 4 | — | 0480-tools-1.js |
| toolMoment | 30961 | 1 | — | 0480-tools-1.js |
| toolCopy | 30962 | 1 | — | 0480-tools-1.js |
| toolKeep | 30963 | 1 | — | 0480-tools-1.js |
| toolMemo | 30965 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30966 | 1 | — | 0480-tools-1.js |
| itApi | 30967 | 8 | — | 0480-tools-1.js |
| loadCAD | 30976 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30982 | 4 | — | 0480-tools-1.js |
| cadApi | 30986 | 12 | — | 0480-tools-1.js |
| openCAD | 30998 | 4 | — | 0480-tools-1.js |
| pickCad | 31004 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31029 | 8 | — | 0480-tools-1.js |
| cadArrived | 31037 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31064 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31067 | 4 | — | 0480-tools-1.js |
| arApi | 31073 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31080 | 3 | — | 0480-tools-1.js |
| loadTech | 31086 | 4 | — | 0480-tools-1.js |
| jsonOf | 31090 | 1 | — | 0480-tools-1.js |
| techApi | 31091 | 23 | — | 0480-tools-1.js |
| openTech | 31114 | 3 | — | 0480-tools-1.js |
| addToolLine | 31119 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31132 | 1 | — | 0480-tools-1.js |
| itKindOf | 31137 | 15 | — | 0480-tools-1.js |
| itWork | 31152 | 4 | — | 0480-tools-1.js |
| itPreview | 31157 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31166 | 8 | — | 0480-tools-1.js |
| updateItBand | 31177 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31193 | 3 | — | 0480-tools-1.js |
| useTool | 31196 | 11 | — | 0480-tools-1.js |
| toolRow | 31207 | 5 | — | 0480-tools-1.js |
| openTools | 31212 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31255 | 2 | — | 0480-tools-1.js |
| PV | 31258 | 23 | — | 0480-tools-1.js |
| PHYS | 31283 | 144 | — | 0480-tools-1.js |
| sigDigits | 31428 | 8 | — | 0480-tools-1.js |
| sigRound | 31438 | 13 | — | 0480-tools-1.js |
| unitShow | 31452 | 1 | — | 0480-tools-1.js |
| supNum | 31453 | 1 | — | 0480-tools-1.js |
| unitDim | 31456 | 8 | — | 0480-tools-1.js |
| physValue | 31466 | 11 | — | 0480-tools-1.js |
| physParse | 31478 | 6 | — | 0480-tools-1.js |
| physSolve | 31485 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31525 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31722 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31723 | 1 | — | 0480-tools-1.js |
| prRng | 31726 | 5 | — | 0480-tools-1.js |
| prGcd | 31731 | 1 | — | 0480-tools-1.js |
| prQ | 31732 | 1 | — | 0480-tools-1.js |
| prQtext | 31733 | 1 | — | 0480-tools-1.js |
| prPoly | 31736 | 9 | — | 0480-tools-1.js |
| prMake | 31746 | 75 | — | 0480-tools-1.js |
| prSteps | 31822 | 1 | — | 0480-tools-1.js |
| prAsk | 31823 | 6 | — | 0480-tools-1.js |
| prAnswer | 31830 | 8 | — | 0480-tools-1.js |
| prParts | 31839 | 7 | — | 0480-tools-1.js |
| prJudge | 31847 | 23 | — | 0480-tools-1.js |
| prHint | 31871 | 11 | — | 0480-tools-1.js |
| prRedo | 31882 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31883 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31884 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31888 | 2 | — | 0480-tools-1.js |
| prIsIT | 31890 | 1 | — | 0480-tools-1.js |
| prSub | 31891 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31892 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31893 | 76 | — | 0480-tools-1.js |
| prAskIT | 31969 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31995 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32007 | 18 | — | 0480-tools-1.js |
| prHintIT | 32026 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32054 | 32 | — | 0480-tools-1.js |
| itGoName | 32202 | 6 | — | 0490-tools-2.js |
| itGo | 32208 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32213 | 23 | — | 0490-tools-2.js |
| openITIndex | 32236 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32250 | 13 | — | 0490-tools-2.js |
| prPrint | 32263 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32273 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32383 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32467 | 1 | — | 0490-tools-2.js |
| cardOf | 32476 | 1 | — | 0490-tools-2.js |
| levelName | 32477 | 1 | — | 0490-tools-2.js |
| openLearn | 32478 | 30 | — | 0490-tools-2.js |
| cardGraph | 32509 | 34 | — | 0490-tools-2.js |
| cardExample | 32546 | 18 | — | 0490-tools-2.js |
| cardSection | 32564 | 1 | — | 0490-tools-2.js |
| symLearned | 32581 | 1 | — | 0490-tools-2.js |
| symDictInto | 32582 | 26 | — | 0490-tools-2.js |
| symExample | 32610 | 5 | — | 0490-tools-2.js |
| symSlider | 32616 | 25 | — | 0490-tools-2.js |
| openSymCard | 32642 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32669 | 33 | — | 0490-tools-2.js |
| openCard | 32703 | 34 | — | 0490-tools-2.js |
| autoArgs | 32738 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32748 | 27 | — | 0490-tools-2.js |
| keyWhere | 32779 | 8 | — | 0490-tools-2.js |
| howShown | 32787 | 1 | — | 0490-tools-2.js |
| howGo | 32788 | 1 | — | 0490-tools-2.js |
| howRow | 32789 | 9 | — | 0490-tools-2.js |
| cardForLine | 32799 | 24 | — | 0490-tools-2.js |
| cardKeys | 32824 | 1 | — | 0490-tools-2.js |
| cardHow | 32829 | 7 | — | 0490-tools-2.js |
| lsE | 32837 | 1 | — | 0490-tools-2.js |
| lsS | 32838 | 1 | — | 0490-tools-2.js |
| lessonFill | 32849 | 10 | — | 0490-tools-2.js |
| prHow | 32860 | 1 | — | 0490-tools-2.js |
| unitSheet | 32863 | 10 | — | 0490-tools-2.js |
| newestLine | 32876 | 1 | — | 0490-tools-2.js |
| openToolId | 32877 | 1 | — | 0490-tools-2.js |
| open3dTry | 32878 | 7 | — | 0490-tools-2.js |
| needLine | 32885 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32886 | 36 | — | 0490-tools-2.js |
| openAppCard | 32922 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32941 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32946 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32954 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32966 | 8 | — | 0500-lists.js |
| openLists | 32974 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32984 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33043 | 2 | — | 0510-result-actions.js |
| copyActs | 33045 | 1 | — | 0510-result-actions.js |
| valueSheet | 33046 | 6 | — | 0510-result-actions.js |
| resultSheet | 33054 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33068 | 7 | — | 0510-result-actions.js |
| keepResult | 33080 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33247 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33449 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33484 | 10 | — | 0520-settings.js |
| fitBar | 33498 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33509 | 10 | — | 0520-settings.js |
| precisionSheet | 33520 | 14 | — | 0520-settings.js |
| cycle | 33534 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33560 | 5 | — | 0530-about.js |
| shareApp | 33566 | 6 | — | 0530-about.js |
| sendFeedback | 33574 | 9 | — | 0530-about.js |
| openAbout | 33583 | 51 | — | 0530-about.js |
| loadLicenses | 33635 | 10 | — | 0530-about.js |
| openLicenses | 33645 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33675 | 1 | — | 0540-pro.js |
| proPrompt | 33681 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33718 | 5 | — | 0540-pro.js |
| openTerms | 33726 | 1 | — | 0540-pro.js |
| cautionLine | 33732 | 4 | — | 0540-pro.js |
| joinSentences | 33737 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33742 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33754 | 1 | — | 0540-pro.js |
| PRO_LINE | 33756 | 24 | — | 0540-pro.js |
| PRO_INFO | 33781 | 32 | — | 0540-pro.js |
| proFeatures | 33817 | 7 | — | 0540-pro.js |
| proIco | 33847 | 6 | — | 0540-pro.js |
| freeFeatures | 33854 | 6 | — | 0540-pro.js |
| openPro | 33860 | 7 | — | 0540-pro.js |
| proStrip | 33871 | 18 | — | 0540-pro.js |
| fillPro | 33889 | 78 | — | 0540-pro.js |
| buyPro | 33967 | 4 | — | 0540-pro.js |
| restorePro | 33971 | 5 | — | 0540-pro.js |
| proChanged | 33977 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33993 | 30 | — | 0550-export.js |
| plainNumber | 34028 | 10 | — | 0550-export.js |
| clearHistImport | 34046 | 4 | histImport | 0550-export.js |
| importHistory | 34050 | 6 | histImport | 0550-export.js |
| csvContext | 34071 | 6 | — | 0550-export.js |
| readContext | 34077 | 13 | — | 0550-export.js |
| mapSnapshot | 34090 | 1 | — | 0550-export.js |
| fitFormOk | 34095 | 1 | — | 0550-export.js |
| histArith | 34101 | 28 | — | 0550-export.js |
| histValueOk | 34129 | 1 | — | 0550-export.js |
| histDec | 34137 | 1 | — | 0550-export.js |
| histKindCell | 34145 | 1 | — | 0550-export.js |
| histValueCell | 34152 | 1 | — | 0550-export.js |
| histSolFits | 34155 | 9 | — | 0550-export.js |
| histValueFits | 34167 | 21 | — | 0550-export.js |
| histToolFromFile | 34192 | 15 | — | 0550-export.js |
| histKeyExpr | 34208 | 1 | — | 0550-export.js |
| histFromComma | 34210 | 7 | — | 0550-export.js |
| histFromFile | 34221 | 6 | — | 0550-export.js |
| histExprFromFile | 34230 | 4 | — | 0550-export.js |
| histMinute | 34236 | 1 | — | 0550-export.js |
| histFileSame | 34249 | 24 | — | 0550-export.js |
| histAnswerKey | 34276 | 6 | — | 0550-export.js |
| histSameLine | 34282 | 13 | — | 0550-export.js |
| histMergeOk | 34298 | 1 | — | 0550-export.js |
| renumberRead | 34303 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34318 | 6 | — | 0550-export.js |
| parseHistoryFile | 34325 | 91 | — | 0550-export.js |
| histLoss | 34429 | 1 | — | 0550-export.js |
| histCsvKey | 34430 | 1 | — | 0550-export.js |
| readHistoryFile | 34439 | 85 | histPinned | 0550-export.js |
| historyFileText | 34528 | 1 | — | 0550-export.js |
| exportHistory | 34531 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34562 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34567 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34575 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34585 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34591 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34600 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34618 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34648 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34671 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34678 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34713 | 7 | — | 0570-back-pause.js |
| resetKeys | 34724 | 20 | — | 0570-back-pause.js |
| resetSheet | 34744 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34769 | 12 | — | 0570-back-pause.js |
| undoReady | 34783 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34787 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34789 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34792 | 7 | — | 0570-back-pause.js |
| resetAll | 34799 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34829 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34835 | 10 | — | 0570-back-pause.js |
| resetUndo | 34845 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34905 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34914 | 9 | — | 0570-back-pause.js |
| plainObj | 34923 | 1 | — | 0570-back-pause.js |
| nameOk | 34925 | 1 | — | 0570-back-pause.js |
| textOk | 34926 | 1 | — | 0570-back-pause.js |
| defVarOk | 34927 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34928 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34931 | 2 | — | 0570-back-pause.js |
| backupValue | 34934 | 51 | — | 0570-back-pause.js |
| backupCheck | 34988 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35037 | 4 | — | 0570-back-pause.js |
| utf8Size | 35062 | 10 | — | 0570-back-pause.js |
| megabytes | 35072 | 1 | — | 0570-back-pause.js |
| groupedInt | 35073 | 1 | — | 0570-back-pause.js |
| backupOver | 35075 | 35 | — | 0570-back-pause.js |
| backupData | 35111 | 23 | — | 0570-back-pause.js |
| backupExport | 35134 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35171 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35185 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35203 | 13 | — | 0570-back-pause.js |
| backupArrived | 35217 | 7 | — | 0570-back-pause.js |
| backupSheet | 35225 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35255 | 12 | — | 0570-back-pause.js |
| backupApply | 35267 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35315 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35316 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35349 | 3 | — | 0580-boot.js |
| activeSkin | 35352 | 1 | — | 0580-boot.js |
| skinFace | 35354 | 6 | — | 0580-boot.js |
| openSettingAt | 35361 | 8 | — | 0580-boot.js |
| openThemes | 35370 | 5 | — | 0580-boot.js |
| closeSkinTip | 35380 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35381 | 21 | skinTip | 0580-boot.js |
| tellBars | 35405 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35415 | 7 | — | 0580-boot.js |
| addKeyHint | 35423 | 4 | — | 0580-boot.js |
| syncKeyHints | 35427 | 6 | — | 0580-boot.js |
| fitKeyHints | 35435 | 13 | — | 0580-boot.js |
| applyTheme | 35449 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35480 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35504 | 20 | — | 0580-boot.js |
| chooseLanguage | 35527 | 5 | — | 0580-boot.js |
| langAutoLabel | 35533 | 5 | — | 0580-boot.js |
| langAutoNote | 35538 | 1 | — | 0580-boot.js |
| setLanguage | 35539 | 25 | — | 0580-boot.js |
| boot | 35588 | 28 | — | 0580-boot.js |
| startupMark | 35621 | 8 | — | 0580-boot.js |
| startEngine | 35629 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
