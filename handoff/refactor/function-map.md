# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,685、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22102 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29820 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28881 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23475 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21846 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4932 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26741 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24892 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15679 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33246 | 202 | settings | 0520-settings.js |
| liquidPaint | 20932 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24112 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8524 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31524 | 189 | tools | 0480-tools-1.js |
| openPlot | 12893 | 188 | sliders (1.15.0) | 0190-sliders.js |
| surfacePaint | 19926 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18260 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19019 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15902 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20724 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30554 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28487 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25197 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31282 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16466 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10734 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15426 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15181 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13549 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20398 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10882 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1406 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2396 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26971 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1304 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10257 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1413 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1902 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2137 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25370 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7681 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2361 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25498 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28760 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1410 | 45 | 2 | keepLine, releaseKept |
| histSel | 1386 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1415 | 7 | 2 | liveCell, liveCellOff |
| page | 1697 | 7 | 2 | setPage, settingsChanged |
| sugData | 11759 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35313 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1386 | 4 | 2 | closeNews, showNews |
| memory | 1388 | 4 | 2 | memAdd, memOp |
| fromBand | 1416 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4909 | 3 | 2 | commit, commitWork |
| stopping | 4909 | 3 | 2 | commit, commitWork |
| skinTip | 35378 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 34042 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26186 | 4 | 1 | digitsMark |
| histReveal | 1419 | 3 | 1 | revealHistLine |
| pinch | 1546 | 3 | 1 | bindPinch |
| olderJob | 7681 | 3 | 1 | renderHistory |
| engineName | 33549 | 3 | 1 | startEngine |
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
| openPlot | 12893 | 188 | — | 0190-sliders.js |
| openPlotWith | 13089 | 30 | — | 0190-sliders.js |
| askEngine | 13125 | 4 | — | 0190-sliders.js |
| numValue | 13133 | 4 | — | 0190-sliders.js |
| exactText | 13138 | 4 | — | 0190-sliders.js |
| applyPending | 13143 | 35 | — | 0190-sliders.js |
| compute | 13178 | 90 | — | 0190-sliders.js |
| autoView | 13268 | 50 | — | 0190-sliders.js |
| ctlRoom | 13319 | 4 | — | 0190-sliders.js |
| withoutRoom | 13324 | 5 | — | 0190-sliders.js |
| gifRoom | 13330 | 5 | — | 0190-sliders.js |
| niceStep | 13335 | 6 | — | 0190-sliders.js |
| engineNum | 13342 | 3 | — | 0190-sliders.js |
| fmt | 13346 | 7 | — | 0190-sliders.js |
| gridValues | 13355 | 8 | — | 0190-sliders.js |
| viewOk | 13364 | 4 | — | 0190-sliders.js |
| draw | 13368 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13479 | 27 | — | 0190-sliders.js |
| shortValue | 13508 | 10 | — | 0190-sliders.js |
| zoom | 13518 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13549 | 134 | — | 0190-sliders.js |
| showPoint | 13683 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13709 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13758 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13759 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13764 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13780 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13784 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13785 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13800 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13826 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13833 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13848 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13889 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13893 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13894 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13896 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13905 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13916 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13927 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13938 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13962 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13975 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13996 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14010 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14029 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14047 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14049 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14062 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14089 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14091 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14096 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14109 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14117 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14119 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14138 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14161 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14167 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14174 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14193 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14219 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14231 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14244 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14251 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14252 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14254 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14255 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14261 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14278 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14305 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14373 | 56 | — | 0230-area.js |
| syncAreaBox | 14430 | 8 | — | 0230-area.js |
| setAreaOpen | 14440 | 11 | — | 0230-area.js |
| revToggled | 14453 | 11 | — | 0230-area.js |
| revFailed | 14472 | 6 | — | 0230-area.js |
| revLit | 14478 | 1 | — | 0230-area.js |
| revTo3d | 14479 | 25 | — | 0230-area.js |
| revHint | 14506 | 5 | — | 0230-area.js |
| revReady | 14513 | 7 | — | 0230-area.js |
| buildShapes | 14524 | 27 | — | 0230-area.js |
| buildShapes2d | 14551 | 1 | — | 0230-area.js |
| drawShape2d | 14554 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14565 | 19 | — | 0230-area.js |
| areaG | 14584 | 1 | — | 0230-area.js |
| areaTyped | 14588 | 1 | — | 0230-area.js |
| areaPairChanged | 14589 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14656 | 16 | — | 0230-area.js |
| findCrossings | 14674 | 32 | — | 0230-area.js |
| niceNumber | 14708 | 14 | — | 0230-area.js |
| short | 14722 | 1 | — | 0230-area.js |
| numberPart | 14724 | 4 | — | 0230-area.js |
| splitRoots | 14729 | 8 | — | 0230-area.js |
| computeArea | 14740 | 10 | — | 0230-area.js |
| areaKey | 14751 | 4 | — | 0230-area.js |
| showAreaMode | 14755 | 7 | — | 0230-area.js |
| setAreaMode | 14762 | 11 | — | 0230-area.js |
| revealArea | 14774 | 9 | — | 0230-area.js |
| computeAreaOnly | 14784 | 72 | — | 0230-area.js |
| numberPartVec | 14856 | 1 | — | 0230-area.js |
| seriesY | 14859 | 11 | — | 0230-area.js |
| drawArea | 14870 | 88 | — | 0230-area.js |
| fmtK | 14959 | 5 | — | 0230-area.js |
| revState | 14965 | 4 | — | 0230-area.js |
| revUndoable | 14969 | 12 | — | 0230-area.js |
| revRestore | 14981 | 7 | — | 0230-area.js |
| revOpen | 14989 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15008 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15009 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15011 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15015 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15025 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15028 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15041 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15075 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15082 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15090 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15110 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15120 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15124 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15179 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15181 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15319 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15346 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15426 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15568 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15600 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15613 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15629 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15630 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15632 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15644 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15657 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15664 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15668 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15679 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15885 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15902 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16068 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16086 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16089 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16113 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16133 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16140 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16165 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16178 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16244 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16358 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16393 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16406 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16435 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16457 | 1 | — | 0260-volume.js |
| shapeTo3d | 16459 | 7 | — | 0260-volume.js |
| buildVolume3d | 16466 | 141 | — | 0260-volume.js |
| volumeAuto | 16609 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16621 | 6 | — | 0260-volume.js |
| drawSphere | 16629 | 25 | — | 0260-volume.js |
| clearVolume | 16655 | 8 | — | 0260-volume.js |
| setVolumeShade | 16665 | 14 | — | 0260-volume.js |
| solidNow | 16687 | 7 | — | 0260-volume.js |
| showSolidValues | 16694 | 17 | — | 0260-volume.js |
| solidRefresh | 16712 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16717 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16724 | 30 | — | 0260-volume.js |
| volumeSetup | 16755 | 10 | — | 0260-volume.js |
| realRegion | 16775 | 9 | — | 0260-volume.js |
| findRealRegion | 16784 | 58 | — | 0260-volume.js |
| signChanges | 16843 | 9 | — | 0260-volume.js |
| polar | 16852 | 1 | — | 0260-volume.js |
| regionExpr | 16855 | 6 | — | 0260-volume.js |
| regionNumeric | 16863 | 10 | — | 0260-volume.js |
| regionDigits | 16874 | 1 | — | 0260-volume.js |
| regionExact | 16880 | 1 | — | 0260-volume.js |
| regionIntegral | 16883 | 9 | — | 0260-volume.js |
| aboutValue | 16893 | 1 | — | 0260-volume.js |
| computeVolume | 16896 | 32 | — | 0260-volume.js |
| encOffer | 16931 | 9 | — | 0260-volume.js |
| computeSurface | 16942 | 64 | — | 0260-volume.js |
| encD | 17029 | 1 | — | 0260-volume.js |
| encGrid | 17031 | 5 | — | 0260-volume.js |
| encParts | 17037 | 22 | — | 0260-volume.js |
| encEdge | 17061 | 14 | — | 0260-volume.js |
| nearSimples | 17076 | 12 | — | 0260-volume.js |
| nearSimple | 17088 | 1 | — | 0260-volume.js |
| shiftSq | 17090 | 1 | — | 0260-volume.js |
| encValues | 17092 | 1 | — | 0260-volume.js |
| encRound | 17094 | 39 | — | 0260-volume.js |
| encRect | 17135 | 33 | — | 0260-volume.js |
| encSum | 17170 | 28 | — | 0260-volume.js |
| encNumeric | 17200 | 6 | — | 0260-volume.js |
| encText | 17207 | 12 | — | 0260-volume.js |
| encExpr | 17221 | 13 | — | 0260-volume.js |
| encIntegral | 17236 | 20 | — | 0260-volume.js |
| encRegion | 17259 | 34 | — | 0260-volume.js |
| computeEnclosed | 17294 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17384 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17385 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17399 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17416 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17418 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17517 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17589 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17606 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17606 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17608 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17615 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17630 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17638 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17644 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17678 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17688 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17699 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17783 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17789 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17807 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17880 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17882 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17891 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17916 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17947 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18013 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18033 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18046 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18057 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18058 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18064 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18114 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18115 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18121 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18145 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18154 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18185 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18192 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18195 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18202 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18220 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18224 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18247 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18254 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18259 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18260 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18437 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18450 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18500 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18508 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18524 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18558 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18576 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18577 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18584 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18590 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18602 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18607 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18622 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18641 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18662 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18712 | 10 | — | 0290-3d-plot-1.js |
| labText | 18723 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18726 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18727 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18738 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18753 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18758 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18777 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18792 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18821 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18823 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18825 | 1 | — | 0290-3d-plot-1.js |
| digits | 18827 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18837 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18841 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18848 | 29 | — | 0290-3d-plot-1.js |
| digText | 18878 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18887 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18889 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18891 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18895 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18907 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18987 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18996 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19012 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19019 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19186 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19213 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19242 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19263 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19275 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19288 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19301 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19361 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19364 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19393 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19471 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19502 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19544 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19590 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19597 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19603 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19612 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19617 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19623 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19624 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19625 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19629 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19630 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19631 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19639 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19691 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19715 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19772 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19802 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19833 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19857 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19864 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19919 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19926 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20137 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20156 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20199 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20202 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20203 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20205 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20209 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20215 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20330 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20378 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20398 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20533 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20546 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20603 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20724 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20889 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20932 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21132 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21153 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21155 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21166 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21185 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21216 | 1 | — | 0310-3d-plot-3.js |
| pp | 21218 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21221 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21228 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21238 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21245 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21283 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21323 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21331 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21338 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21368 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21370 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21377 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21394 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21408 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21483 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21598 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21668 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21697 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21750 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21775 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21834 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21846 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22098 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22102 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22885 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22898 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22919 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22950 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23170 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23171 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23173 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23182 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23183 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23185 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23188 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23189 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23195 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23206 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23207 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23220 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23253 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23265 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23285 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23308 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23332 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23353 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23368 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23388 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23413 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23423 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23446 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23475 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23997 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24003 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24005 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24024 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24082 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24086 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24092 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24100 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24112 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24312 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24315 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24318 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24319 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24320 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24346 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24353 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24365 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24374 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24394 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24417 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24423 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24427 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24446 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24484 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24528 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24562 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24564 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24565 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24571 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24573 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24585 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24598 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24610 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24621 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24640 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24653 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24675 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24682 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24694 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24699 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24744 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24772 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24787 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24824 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24892 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25101 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25126 | 14 | — | 0380-user-definitions.js |
| noteNames | 25141 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25157 | 26 | — | 0380-user-definitions.js |
| renameDef | 25187 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25196 | 1 | — | 0380-user-definitions.js |
| openDefs | 25197 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25344 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25352 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25371 | 9 | — | 0390-exchange-rates.js |
| openRates | 25380 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25414 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25424 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25425 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25434 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25445 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25455 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25499 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25519 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25530 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25543 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25556 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25557 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25592 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25593 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25607 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25628 | 19 | — | 0400-history-search-selection.js |
| valueNumber | 25650 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25658 | 12 | — | 0400-history-search-selection.js |
| selMore | 25670 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25740 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25745 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25756 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25761 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25778 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25787 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25812 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25837 | 12 | — | 0410-memory-keys.js |
| showMemory | 25849 | 6 | — | 0410-memory-keys.js |
| memOp | 25861 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25878 | 3 | — | 0410-memory-keys.js |
| memAdd | 25881 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25931 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25948 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25958 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25964 | 5 | — | 0420-what-is-new.js |
| closeNews | 25971 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25972 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26017 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26040 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26041 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26044 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26055 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26057 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26086 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26096 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26101 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26110 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26160 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26162 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26178 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26187 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26196 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26214 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26236 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26254 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26263 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26280 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26283 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26289 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26298 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26308 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26319 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26342 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26363 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26364 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26378 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26384 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26390 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26405 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26509 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26516 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26544 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26550 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26559 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26566 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26575 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26580 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26585 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26586 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26587 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26596 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26601 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26612 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26619 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26643 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26646 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26663 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26694 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26701 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26704 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26707 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26711 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26722 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26741 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26956 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26974 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26976 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26984 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26987 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26996 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27003 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27010 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27038 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27039 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27043 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27055 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27069 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27131 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27164 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27253 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27266 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27299 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27362 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27364 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27400 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27407 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27409 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27410 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27412 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27412 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27413 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27415 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27417 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27418 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27421 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27425 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27425 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27427 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27428 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27429 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27431 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27433 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27446 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27452 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27455 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27460 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27521 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27531 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27541 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27644 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27719 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27769 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27842 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27882 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27887 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27893 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27951 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27958 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27960 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27980 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27981 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27982 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27984 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27987 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27988 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28034 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28049 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28053 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28059 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28065 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28111 | 1 | — | 0450-conversion.js |
| fuelFrom | 28112 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28115 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28134 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28136 | 5 | — | 0460-statistics-1.js |
| statNum | 28142 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28157 | 5 | — | 0460-statistics-1.js |
| statVal | 28166 | 4 | — | 0460-statistics-1.js |
| statPlain | 28177 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28198 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28210 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28221 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28234 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28241 | 4 | — | 0460-statistics-1.js |
| statMedian | 28251 | 1 | — | 0460-statistics-1.js |
| statSum | 28255 | 5 | — | 0460-statistics-1.js |
| statOne | 28261 | 17 | — | 0460-statistics-1.js |
| allSame | 28281 | 1 | — | 0460-statistics-1.js |
| statLine | 28284 | 17 | — | 0460-statistics-1.js |
| statR2 | 28303 | 10 | — | 0460-statistics-1.js |
| statModels | 28314 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28433 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28443 | 14 | — | 0460-statistics-1.js |
| slipKey | 28485 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28487 | 155 | — | 0460-statistics-1.js |
| importDecode | 28657 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28674 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28695 | 7 | — | 0460-statistics-1.js |
| importParse | 28703 | 33 | — | 0460-statistics-1.js |
| importFailText | 28736 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28747 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28762 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28837 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28861 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28867 | 2 | — | 0460-statistics-1.js |
| noteWord | 28870 | 1 | — | 0460-statistics-1.js |
| noteUses | 28872 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28881 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29532 | 9 | — | 0460-statistics-1.js |
| DISTS | 29542 | 7 | — | 0460-statistics-1.js |
| distCheck | 29551 | 7 | — | 0460-statistics-1.js |
| distPdf | 29559 | 14 | — | 0460-statistics-1.js |
| distMoments | 29591 | 7 | — | 0470-statistics-2.js |
| distRange | 29598 | 8 | — | 0470-statistics-2.js |
| distExpr | 29612 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29629 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29672 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29700 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29716 | 8 | — | 0470-statistics-2.js |
| tickNum | 29724 | 1 | — | 0470-statistics-2.js |
| binStep | 29728 | 10 | — | 0470-statistics-2.js |
| statPoly | 29739 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29760 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29762 | 1 | — | 0470-statistics-2.js |
| statsNow | 29768 | 1 | — | 0470-statistics-2.js |
| statsWith | 29772 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29783 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29806 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29820 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30554 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30917 | 1 | — | 0480-tools-1.js |
| toolMatches | 30918 | 6 | — | 0480-tools-1.js |
| toolTexts | 30929 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30942 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30951 | 4 | — | 0480-tools-1.js |
| toolMoment | 30960 | 1 | — | 0480-tools-1.js |
| toolCopy | 30961 | 1 | — | 0480-tools-1.js |
| toolKeep | 30962 | 1 | — | 0480-tools-1.js |
| toolMemo | 30964 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30965 | 1 | — | 0480-tools-1.js |
| itApi | 30966 | 8 | — | 0480-tools-1.js |
| loadCAD | 30975 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30981 | 4 | — | 0480-tools-1.js |
| cadApi | 30985 | 12 | — | 0480-tools-1.js |
| openCAD | 30997 | 4 | — | 0480-tools-1.js |
| pickCad | 31003 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31028 | 8 | — | 0480-tools-1.js |
| cadArrived | 31036 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31063 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31066 | 4 | — | 0480-tools-1.js |
| arApi | 31072 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31079 | 3 | — | 0480-tools-1.js |
| loadTech | 31085 | 4 | — | 0480-tools-1.js |
| jsonOf | 31089 | 1 | — | 0480-tools-1.js |
| techApi | 31090 | 23 | — | 0480-tools-1.js |
| openTech | 31113 | 3 | — | 0480-tools-1.js |
| addToolLine | 31118 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31131 | 1 | — | 0480-tools-1.js |
| itKindOf | 31136 | 15 | — | 0480-tools-1.js |
| itWork | 31151 | 4 | — | 0480-tools-1.js |
| itPreview | 31156 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31165 | 8 | — | 0480-tools-1.js |
| updateItBand | 31176 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31192 | 3 | — | 0480-tools-1.js |
| useTool | 31195 | 11 | — | 0480-tools-1.js |
| toolRow | 31206 | 5 | — | 0480-tools-1.js |
| openTools | 31211 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31254 | 2 | — | 0480-tools-1.js |
| PV | 31257 | 23 | — | 0480-tools-1.js |
| PHYS | 31282 | 144 | — | 0480-tools-1.js |
| sigDigits | 31427 | 8 | — | 0480-tools-1.js |
| sigRound | 31437 | 13 | — | 0480-tools-1.js |
| unitShow | 31451 | 1 | — | 0480-tools-1.js |
| supNum | 31452 | 1 | — | 0480-tools-1.js |
| unitDim | 31455 | 8 | — | 0480-tools-1.js |
| physValue | 31465 | 11 | — | 0480-tools-1.js |
| physParse | 31477 | 6 | — | 0480-tools-1.js |
| physSolve | 31484 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31524 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31721 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31722 | 1 | — | 0480-tools-1.js |
| prRng | 31725 | 5 | — | 0480-tools-1.js |
| prGcd | 31730 | 1 | — | 0480-tools-1.js |
| prQ | 31731 | 1 | — | 0480-tools-1.js |
| prQtext | 31732 | 1 | — | 0480-tools-1.js |
| prPoly | 31735 | 9 | — | 0480-tools-1.js |
| prMake | 31745 | 75 | — | 0480-tools-1.js |
| prSteps | 31821 | 1 | — | 0480-tools-1.js |
| prAsk | 31822 | 6 | — | 0480-tools-1.js |
| prAnswer | 31829 | 8 | — | 0480-tools-1.js |
| prParts | 31838 | 7 | — | 0480-tools-1.js |
| prJudge | 31846 | 23 | — | 0480-tools-1.js |
| prHint | 31870 | 11 | — | 0480-tools-1.js |
| prRedo | 31881 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31882 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31883 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31887 | 2 | — | 0480-tools-1.js |
| prIsIT | 31889 | 1 | — | 0480-tools-1.js |
| prSub | 31890 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31891 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31892 | 76 | — | 0480-tools-1.js |
| prAskIT | 31968 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31994 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32006 | 18 | — | 0480-tools-1.js |
| prHintIT | 32025 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32053 | 32 | — | 0480-tools-1.js |
| itGoName | 32201 | 6 | — | 0490-tools-2.js |
| itGo | 32207 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32212 | 23 | — | 0490-tools-2.js |
| openITIndex | 32235 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32249 | 13 | — | 0490-tools-2.js |
| prPrint | 32262 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32272 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32382 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32466 | 1 | — | 0490-tools-2.js |
| cardOf | 32475 | 1 | — | 0490-tools-2.js |
| levelName | 32476 | 1 | — | 0490-tools-2.js |
| openLearn | 32477 | 30 | — | 0490-tools-2.js |
| cardGraph | 32508 | 34 | — | 0490-tools-2.js |
| cardExample | 32545 | 18 | — | 0490-tools-2.js |
| cardSection | 32563 | 1 | — | 0490-tools-2.js |
| symLearned | 32580 | 1 | — | 0490-tools-2.js |
| symDictInto | 32581 | 26 | — | 0490-tools-2.js |
| symExample | 32609 | 5 | — | 0490-tools-2.js |
| symSlider | 32615 | 25 | — | 0490-tools-2.js |
| openSymCard | 32641 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32668 | 33 | — | 0490-tools-2.js |
| openCard | 32702 | 34 | — | 0490-tools-2.js |
| autoArgs | 32737 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32747 | 27 | — | 0490-tools-2.js |
| keyWhere | 32778 | 8 | — | 0490-tools-2.js |
| howShown | 32786 | 1 | — | 0490-tools-2.js |
| howGo | 32787 | 1 | — | 0490-tools-2.js |
| howRow | 32788 | 9 | — | 0490-tools-2.js |
| cardForLine | 32798 | 24 | — | 0490-tools-2.js |
| cardKeys | 32823 | 1 | — | 0490-tools-2.js |
| cardHow | 32828 | 7 | — | 0490-tools-2.js |
| lsE | 32836 | 1 | — | 0490-tools-2.js |
| lsS | 32837 | 1 | — | 0490-tools-2.js |
| lessonFill | 32848 | 10 | — | 0490-tools-2.js |
| prHow | 32859 | 1 | — | 0490-tools-2.js |
| unitSheet | 32862 | 10 | — | 0490-tools-2.js |
| newestLine | 32875 | 1 | — | 0490-tools-2.js |
| openToolId | 32876 | 1 | — | 0490-tools-2.js |
| open3dTry | 32877 | 7 | — | 0490-tools-2.js |
| needLine | 32884 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32885 | 36 | — | 0490-tools-2.js |
| openAppCard | 32921 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32940 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32945 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32953 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32965 | 8 | — | 0500-lists.js |
| openLists | 32973 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32983 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33042 | 2 | — | 0510-result-actions.js |
| copyActs | 33044 | 1 | — | 0510-result-actions.js |
| valueSheet | 33045 | 6 | — | 0510-result-actions.js |
| resultSheet | 33053 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33067 | 7 | — | 0510-result-actions.js |
| keepResult | 33079 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33246 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33448 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33483 | 10 | — | 0520-settings.js |
| fitBar | 33497 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33508 | 10 | — | 0520-settings.js |
| precisionSheet | 33519 | 14 | — | 0520-settings.js |
| cycle | 33533 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33559 | 5 | — | 0530-about.js |
| shareApp | 33565 | 6 | — | 0530-about.js |
| sendFeedback | 33573 | 9 | — | 0530-about.js |
| openAbout | 33582 | 51 | — | 0530-about.js |
| loadLicenses | 33634 | 10 | — | 0530-about.js |
| openLicenses | 33644 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33674 | 1 | — | 0540-pro.js |
| proPrompt | 33680 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33717 | 5 | — | 0540-pro.js |
| openTerms | 33725 | 1 | — | 0540-pro.js |
| cautionLine | 33731 | 4 | — | 0540-pro.js |
| joinSentences | 33736 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33741 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33753 | 1 | — | 0540-pro.js |
| PRO_LINE | 33755 | 24 | — | 0540-pro.js |
| PRO_INFO | 33780 | 32 | — | 0540-pro.js |
| proFeatures | 33816 | 7 | — | 0540-pro.js |
| proIco | 33846 | 6 | — | 0540-pro.js |
| freeFeatures | 33853 | 6 | — | 0540-pro.js |
| openPro | 33859 | 7 | — | 0540-pro.js |
| proStrip | 33870 | 18 | — | 0540-pro.js |
| fillPro | 33888 | 78 | — | 0540-pro.js |
| buyPro | 33966 | 4 | — | 0540-pro.js |
| restorePro | 33970 | 5 | — | 0540-pro.js |
| proChanged | 33976 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33992 | 30 | — | 0550-export.js |
| plainNumber | 34027 | 10 | — | 0550-export.js |
| clearHistImport | 34045 | 4 | histImport | 0550-export.js |
| importHistory | 34049 | 6 | histImport | 0550-export.js |
| csvContext | 34070 | 6 | — | 0550-export.js |
| readContext | 34076 | 13 | — | 0550-export.js |
| mapSnapshot | 34089 | 1 | — | 0550-export.js |
| fitFormOk | 34094 | 1 | — | 0550-export.js |
| histArith | 34100 | 28 | — | 0550-export.js |
| histValueOk | 34128 | 1 | — | 0550-export.js |
| histDec | 34136 | 1 | — | 0550-export.js |
| histKindCell | 34144 | 1 | — | 0550-export.js |
| histValueCell | 34151 | 1 | — | 0550-export.js |
| histSolFits | 34154 | 9 | — | 0550-export.js |
| histValueFits | 34166 | 21 | — | 0550-export.js |
| histToolFromFile | 34191 | 15 | — | 0550-export.js |
| histKeyExpr | 34207 | 1 | — | 0550-export.js |
| histFromComma | 34209 | 7 | — | 0550-export.js |
| histFromFile | 34220 | 6 | — | 0550-export.js |
| histExprFromFile | 34229 | 4 | — | 0550-export.js |
| histMinute | 34235 | 1 | — | 0550-export.js |
| histFileSame | 34248 | 24 | — | 0550-export.js |
| histAnswerKey | 34275 | 6 | — | 0550-export.js |
| histSameLine | 34281 | 13 | — | 0550-export.js |
| histMergeOk | 34297 | 1 | — | 0550-export.js |
| renumberRead | 34302 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34317 | 6 | — | 0550-export.js |
| parseHistoryFile | 34324 | 91 | — | 0550-export.js |
| histLoss | 34428 | 1 | — | 0550-export.js |
| histCsvKey | 34429 | 1 | — | 0550-export.js |
| readHistoryFile | 34438 | 85 | histPinned | 0550-export.js |
| historyFileText | 34527 | 1 | — | 0550-export.js |
| exportHistory | 34530 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34561 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34566 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34574 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34584 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34590 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34599 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34617 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34647 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34670 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34677 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34712 | 7 | — | 0570-back-pause.js |
| resetKeys | 34723 | 20 | — | 0570-back-pause.js |
| resetSheet | 34743 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34768 | 12 | — | 0570-back-pause.js |
| undoReady | 34782 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34786 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34788 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34791 | 7 | — | 0570-back-pause.js |
| resetAll | 34798 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34828 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34834 | 10 | — | 0570-back-pause.js |
| resetUndo | 34844 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34904 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34913 | 9 | — | 0570-back-pause.js |
| plainObj | 34922 | 1 | — | 0570-back-pause.js |
| nameOk | 34924 | 1 | — | 0570-back-pause.js |
| textOk | 34925 | 1 | — | 0570-back-pause.js |
| defVarOk | 34926 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34927 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34930 | 2 | — | 0570-back-pause.js |
| backupValue | 34933 | 51 | — | 0570-back-pause.js |
| backupCheck | 34987 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35036 | 4 | — | 0570-back-pause.js |
| utf8Size | 35061 | 10 | — | 0570-back-pause.js |
| megabytes | 35071 | 1 | — | 0570-back-pause.js |
| groupedInt | 35072 | 1 | — | 0570-back-pause.js |
| backupOver | 35074 | 35 | — | 0570-back-pause.js |
| backupData | 35110 | 23 | — | 0570-back-pause.js |
| backupExport | 35133 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35170 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35184 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35202 | 13 | — | 0570-back-pause.js |
| backupArrived | 35216 | 7 | — | 0570-back-pause.js |
| backupSheet | 35224 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35254 | 12 | — | 0570-back-pause.js |
| backupApply | 35266 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35314 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35315 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35348 | 3 | — | 0580-boot.js |
| activeSkin | 35351 | 1 | — | 0580-boot.js |
| skinFace | 35353 | 6 | — | 0580-boot.js |
| openSettingAt | 35360 | 8 | — | 0580-boot.js |
| openThemes | 35369 | 5 | — | 0580-boot.js |
| closeSkinTip | 35379 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35380 | 21 | skinTip | 0580-boot.js |
| tellBars | 35404 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35414 | 7 | — | 0580-boot.js |
| addKeyHint | 35422 | 4 | — | 0580-boot.js |
| syncKeyHints | 35426 | 6 | — | 0580-boot.js |
| fitKeyHints | 35434 | 13 | — | 0580-boot.js |
| applyTheme | 35448 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35479 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35503 | 20 | — | 0580-boot.js |
| chooseLanguage | 35526 | 5 | — | 0580-boot.js |
| langAutoLabel | 35532 | 5 | — | 0580-boot.js |
| langAutoNote | 35537 | 1 | — | 0580-boot.js |
| setLanguage | 35538 | 25 | — | 0580-boot.js |
| boot | 35587 | 28 | — | 0580-boot.js |
| startupMark | 35620 | 8 | — | 0580-boot.js |
| startEngine | 35628 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
