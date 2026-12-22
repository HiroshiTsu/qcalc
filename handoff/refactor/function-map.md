# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,062、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22417 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30187 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29225 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23790 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22161 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5077 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27087 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25211 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15984 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33620 | 202 | settings | 0520-settings.js |
| openPlot | 13153 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21247 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24429 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31896 | 191 | tools | 0480-tools-1.js |
| openWhole | 8690 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18570 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20241 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19332 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16207 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21039 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30924 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28825 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10962 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25518 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31654 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16772 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15729 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15484 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13830 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20713 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11124 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27317 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10426 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25691 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7844 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25819 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29098 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12010 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35690 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5054 | 3 | 2 | commit, commitWork |
| stopping | 5054 | 3 | 2 | commit, commitWork |
| skinTip | 35755 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5054 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11470 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12010 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34437 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3085 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2067 | 6 | 1 | foldKeys |
| dualKeys | 2023 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1976 | 4 | 1 | buildKeypad |
| digitsSeen | 26532 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33950 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5054 | 2 | 1 | commitWork |
| flashTimer | 5348 | 2 | 1 | flashRecorded |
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
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
| timeLimit | 1306 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1324 | 14 | — | 0070-history.js |
| histLineCheck | 1364 | 16 | — | 0070-history.js |
| validAnsNo | 1380 | 1 | — | 0070-history.js |
| histNoOf | 1398 | 1 | — | 0070-history.js |
| numberLines | 1401 | 6 | histNo | 0070-history.js |
| ansSkip | 1415 | 1 | — | 0070-history.js |
| setAnsNos | 1424 | 4 | ansNos | 0070-history.js |
| ansOf | 1430 | 13 | — | 0070-history.js |
| ansFollowHistory | 1445 | 12 | — | 0070-history.js |
| ansNowIndex | 1458 | 6 | — | 0070-history.js |
| toAsk | 1479 | 1 | — | 0070-history.js |
| askUses | 1480 | 16 | — | 0070-history.js |
| saveHistoryNow | 1497 | 1 | — | 0070-history.js |
| trimHistory | 1500 | 6 | — | 0070-history.js |
| clip | 1512 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1561 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1567 | 1 | — | 0080-elements-1.js |
| histUser | 1568 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1569 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1595 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1610 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1621 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1643 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1649 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1668 | 1 | — | 0080-elements-1.js |
| pinchApply | 1671 | 9 | — | 0080-elements-1.js |
| freezeLong | 1684 | 9 | — | 0080-elements-1.js |
| thawLong | 1693 | 1 | — | 0080-elements-1.js |
| bindPinch | 1694 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1804 | 1 | — | 0080-elements-1.js |
| makeKey | 1843 | 44 | — | 0080-elements-1.js |
| bindPress | 1890 | 26 | — | 0080-elements-1.js |
| openVarPop | 1919 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1933 | 1 | — | 0080-elements-1.js |
| symPage | 1937 | 22 | — | 0080-elements-1.js |
| symFields | 1960 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1977 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2025 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2048 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2049 | 12 | — | 0080-elements-1.js |
| foldKeys | 2068 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2084 | 35 | — | 0080-elements-1.js |
| setPage | 2119 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2132 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2145 | 9 | — | 0080-elements-1.js |
| progOn | 2165 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2166 | 4 | — | 0080-elements-1.js |
| progType | 2171 | 7 | — | 0080-elements-1.js |
| progInt | 2179 | 5 | — | 0080-elements-1.js |
| progParts | 2184 | 11 | — | 0080-elements-1.js |
| progBand | 2196 | 10 | progEl | 0080-elements-1.js |
| progSave | 2206 | 1 | — | 0080-elements-1.js |
| rpnClean | 2222 | 9 | — | 0080-elements-1.js |
| rpnItem | 2232 | 8 | — | 0080-elements-1.js |
| rpnLine | 2241 | 1 | — | 0080-elements-1.js |
| rpnFill | 2243 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2250 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2257 | 1 | — | 0080-elements-1.js |
| rpnSave | 2259 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2260 | 1 | — | 0080-elements-1.js |
| rpnKey | 2264 | 7 | — | 0080-elements-1.js |
| rpnArg | 2274 | 14 | — | 0080-elements-1.js |
| rpnWork | 2291 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2301 | 1 | — | 0080-elements-1.js |
| rpnTake | 2302 | 15 | — | 0080-elements-1.js |
| rpnOp | 2317 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2342 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2353 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2364 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2370 | 7 | — | 0080-elements-1.js |
| rpnShown | 2381 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2394 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2425 | 6 | — | 0080-elements-1.js |
| progRefresh | 2432 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2437 | 37 | — | 0080-elements-1.js |
| offerUndo | 2483 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2488 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2506 | 8 | — | 0080-elements-1.js |
| tgt | 2518 | 1 | — | 0080-elements-1.js |
| targetChanged | 2519 | 1 | — | 0080-elements-1.js |
| boxSelected | 2521 | 1 | — | 0080-elements-1.js |
| insert | 2522 | 32 | — | 0080-elements-1.js |
| naturalKey | 2559 | 17 | — | 0080-elements-1.js |
| naturalMove | 2578 | 11 | — | 0080-elements-1.js |
| mlOn | 2596 | 1 | — | 0080-elements-1.js |
| mlLoad | 2597 | 10 | — | 0080-elements-1.js |
| mlSetup | 2608 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2637 | 1 | — | 0080-elements-1.js |
| mlFromField | 2640 | 12 | — | 0080-elements-1.js |
| mlChanged | 2653 | 12 | — | 0080-elements-1.js |
| mlTidy | 2668 | 5 | — | 0080-elements-1.js |
| mlWords | 2674 | 5 | — | 0080-elements-1.js |
| mlTeX | 2684 | 15 | — | 0080-elements-1.js |
| mlInsert | 2700 | 11 | — | 0080-elements-1.js |
| mlAction | 2712 | 9 | — | 0080-elements-1.js |
| action | 2721 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2811 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2929 | 14 | — | 0080-elements-1.js |
| autosize | 2943 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2965 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2972 | 15 | — | 0080-elements-1.js |
| revealX | 2987 | 15 | — | 0080-elements-1.js |
| focusExpr | 3002 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3020 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3052 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3068 | 7 | — | 0090-elements-2.js |
| normalizeField | 3075 | 7 | — | 0090-elements-2.js |
| noteField | 3092 | 9 | — | 0090-elements-2.js |
| stepField | 3101 | 13 | — | 0090-elements-2.js |
| syncTyping | 3116 | 1 | — | 0090-elements-2.js |
| exprChanged | 3117 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3138 | 1 | — | 0090-elements-2.js |
| updateMathView | 3142 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3172 | 8 | — | 0090-elements-2.js |
| mathMarks | 3183 | 9 | — | 0090-elements-2.js |
| naturalSource | 3195 | 8 | — | 0090-elements-2.js |
| revealAt | 3203 | 10 | — | 0090-elements-2.js |
| revealIn | 3214 | 5 | — | 0090-elements-2.js |
| inputNotes | 3251 | 84 | — | 0090-elements-2.js |
| withNotes | 3336 | 10 | — | 0090-elements-2.js |
| previewFor | 3348 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3374 | 9 | — | 0090-elements-2.js |
| runPreview | 3383 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3418 | 16 | — | 0090-elements-2.js |
| shownText | 3435 | 6 | — | 0090-elements-2.js |
| displayResult | 3441 | 6 | — | 0090-elements-2.js |
| copyResultText | 3449 | 5 | — | 0090-elements-2.js |
| latexOf | 3457 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3491 | 20 | — | 0090-elements-2.js |
| ungroupText | 3513 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3519 | 4 | — | 0090-elements-2.js |
| resultText | 3523 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3534 | 40 | — | 0090-elements-2.js |
| supText | 3587 | 1 | — | 0090-elements-2.js |
| topApprox | 3589 | 13 | — | 0090-elements-2.js |
| resultLines | 3603 | 7 | — | 0090-elements-2.js |
| hasUnits | 3611 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3616 | 7 | — | 0090-elements-2.js |
| numberNodes | 3626 | 41 | — | 0090-elements-2.js |
| plainInto | 3668 | 13 | — | 0090-elements-2.js |
| groupText | 3687 | 14 | — | 0090-elements-2.js |
| mathWords | 3705 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3769 | 8 | — | 0090-elements-2.js |
| mjLoad | 3783 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3803 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3840 | 7 | — | 0090-elements-2.js |
| showResult | 3847 | 20 | — | 0090-elements-2.js |
| fitLines | 3869 | 27 | — | 0090-elements-2.js |
| mathResult | 3902 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4042 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4043 | 6 | — | 0090-elements-2.js |
| endsOpen | 4050 | 1 | — | 0090-elements-2.js |
| localMessage | 4051 | 13 | — | 0090-elements-2.js |
| sayable | 4072 | 1 | — | 0090-elements-2.js |
| POLE | 4073 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4074 | 1 | — | 0090-elements-2.js |
| typedCall | 4076 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4087 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4100 | 1 | — | 0100-giac-1.js |
| casKind | 4101 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4120 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4132 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4142 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4152 | 10 | — | 0100-giac-1.js |
| casHint | 4163 | 13 | — | 0100-giac-1.js |
| casLoad | 4179 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4183 | 9 | — | 0100-giac-1.js |
| casFailText | 4194 | 1 | — | 0100-giac-1.js |
| casPlain | 4201 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4202 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4207 | 6 | — | 0100-giac-1.js |
| casSame | 4215 | 5 | — | 0100-giac-1.js |
| casNum | 4236 | 6 | — | 0100-giac-1.js |
| casClose | 4244 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4249 | 1 | — | 0100-giac-1.js |
| listOf | 4250 | 1 | — | 0100-giac-1.js |
| casCheck | 4251 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4359 | 5 | — | 0100-giac-1.js |
| casDefinite | 4369 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4421 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4453 | 23 | — | 0100-giac-1.js |
| topSplit | 4477 | 9 | — | 0100-giac-1.js |
| casAngled | 4492 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4498 | 12 | — | 0100-giac-1.js |
| casTry | 4510 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4645 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4664 | 65 | — | 0100-giac-1.js |
| topArgs | 4730 | 10 | — | 0100-giac-1.js |
| engineForm | 4744 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4745 | 77 | — | 0100-giac-1.js |
| exactAgain | 4833 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4844 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4881 | 15 | — | 0100-giac-1.js |
| quantityName | 4896 | 1 | — | 0100-giac-1.js |
| dimText | 4898 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4910 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4915 | 25 | — | 0100-giac-1.js |
| showPreview | 4948 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4960 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4961 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4962 | 36 | — | 0100-giac-1.js |
| inchHint | 5001 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5012 | 1 | — | 0100-giac-1.js |
| symbolNote | 5015 | 20 | — | 0100-giac-1.js |
| inchNote | 5035 | 11 | — | 0100-giac-1.js |
| cutMessage | 5047 | 6 | — | 0100-giac-1.js |
| commit | 5065 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5077 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5342 | 1 | — | 0100-giac-1.js |
| keptStale | 5343 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5345 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5349 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5356 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5400 | 19 | — | 0100-giac-1.js |
| releaseKept | 5421 | 31 | kept | 0100-giac-1.js |
| keptCut | 5457 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5505 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5528 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5538 | 16 | — | 0100-giac-1.js |
| definitionMade | 5554 | 27 | — | 0100-giac-1.js |
| setInput | 5581 | 8 | — | 0100-giac-1.js |
| hasAns | 5595 | 1 | — | 0110-giac-2.js |
| ansResolved | 5596 | 13 | — | 0110-giac-2.js |
| ansAgain | 5614 | 22 | ansLater | 0110-giac-2.js |
| announce | 5659 | 7 | — | 0110-giac-2.js |
| formBoxes | 5692 | 1 | — | 0110-giac-2.js |
| cfRow | 5694 | 1 | — | 0110-giac-2.js |
| cfCol | 5695 | 1 | — | 0110-giac-2.js |
| cfOp | 5696 | 1 | — | 0110-giac-2.js |
| cfBig | 5697 | 1 | — | 0110-giac-2.js |
| cfT | 5698 | 1 | — | 0110-giac-2.js |
| cfLbl | 5699 | 1 | — | 0110-giac-2.js |
| textWidth | 5799 | 1 | — | 0110-giac-2.js |
| cfTeX | 5801 | 1 | — | 0110-giac-2.js |
| renderTeX | 5802 | 4 | — | 0110-giac-2.js |
| scanBox | 5810 | 11 | — | 0110-giac-2.js |
| boxText | 5822 | 5 | — | 0110-giac-2.js |
| isName | 5827 | 1 | — | 0110-giac-2.js |
| asUnknown | 5830 | 5 | — | 0110-giac-2.js |
| formUnknown | 5838 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5840 | 9 | — | 0110-giac-2.js |
| formVar | 5850 | 5 | — | 0110-giac-2.js |
| formValue | 5855 | 10 | — | 0110-giac-2.js |
| eqNames | 5866 | 4 | — | 0110-giac-2.js |
| countEq | 5870 | 1 | — | 0110-giac-2.js |
| formProblems | 5872 | 36 | — | 0110-giac-2.js |
| formMissing | 5909 | 9 | — | 0110-giac-2.js |
| openForm | 5919 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6040 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6102 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6126 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6176 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6180 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6215 | 7 | — | 0110-giac-2.js |
| showCellPos | 6222 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6227 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6255 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6265 | 1 | — | 0110-giac-2.js |
| buildEquations | 6266 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6300 | 2 | — | 0110-giac-2.js |
| removeEquation | 6302 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6313 | 6 | — | 0110-giac-2.js |
| eqSide | 6320 | 5 | — | 0110-giac-2.js |
| solveExpr | 6325 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6339 | 4 | — | 0110-giac-2.js |
| closeForm | 6343 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6355 | 4 | — | 0110-giac-2.js |
| focusBox | 6362 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6371 | 11 | — | 0110-giac-2.js |
| formEnter | 6385 | 17 | — | 0110-giac-2.js |
| formChanged | 6402 | 63 | — | 0110-giac-2.js |
| revealResult | 6469 | 14 | — | 0110-giac-2.js |
| formInsert | 6484 | 17 | — | 0110-giac-2.js |
| formCalculate | 6501 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6534 | 8 | — | 0110-giac-2.js |
| formRestore | 6542 | 8 | — | 0110-giac-2.js |
| formRemember | 6551 | 19 | — | 0110-giac-2.js |
| keepDraft | 6573 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6578 | 5 | — | 0110-giac-2.js |
| formStep | 6584 | 14 | — | 0110-giac-2.js |
| formClear | 6598 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6609 | 23 | — | 0110-giac-2.js |
| matrixCells | 6633 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6643 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6656 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6673 | 11 | — | 0110-giac-2.js |
| pasteValue | 6686 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6694 | 10 | — | 0110-giac-2.js |
| pastedValues | 6705 | 12 | — | 0110-giac-2.js |
| pasteText | 6719 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6725 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6792 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6801 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6830 | 27 | — | 0110-giac-2.js |
| parseBlock | 6857 | 17 | — | 0110-giac-2.js |
| formPaste | 6874 | 42 | — | 0110-giac-2.js |
| splitTop | 6918 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6929 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6972 | 8 | — | 0110-giac-2.js |
| hasX | 6986 | 1 | — | 0110-giac-2.js |
| hasVar | 6987 | 1 | — | 0110-giac-2.js |
| r6 | 6988 | 1 | — | 0110-giac-2.js |
| eqVars | 6989 | 4 | — | 0110-giac-2.js |
| formGraphable | 6993 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7013 | 11 | — | 0110-giac-2.js |
| around | 7024 | 1 | — | 0110-giac-2.js |
| pairText | 7025 | 1 | — | 0110-giac-2.js |
| formGraph | 7026 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7110 | 11 | — | 0120-giac-3.js |
| plotSystem | 7122 | 15 | — | 0120-giac-3.js |
| matrixRows | 7148 | 15 | — | 0120-giac-3.js |
| graphRoute | 7163 | 32 | — | 0120-giac-3.js |
| graphOf | 7195 | 23 | — | 0120-giac-3.js |
| graphLabel | 7219 | 2 | — | 0120-giac-3.js |
| plottable | 7226 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7235 | 1 | — | 0120-giac-3.js |
| beforeClose | 7237 | 4 | — | 0120-giac-3.js |
| selectBox | 7243 | 17 | — | 0120-giac-3.js |
| firstPart | 7262 | 5 | — | 0120-giac-3.js |
| referenceParts | 7280 | 1 | — | 0120-giac-3.js |
| referenceText | 7281 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7282 | 1 | — | 0120-giac-3.js |
| lineRefs | 7284 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7285 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7307 | 16 | — | 0120-giac-3.js |
| rowValue | 7328 | 7 | — | 0120-giac-3.js |
| insertText | 7338 | 7 | — | 0120-giac-3.js |
| wrapValue | 7345 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7359 | 7 | — | 0120-giac-3.js |
| roundHowText | 7367 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7373 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7398 | 4 | — | 0120-giac-3.js |
| halfUlp | 7403 | 5 | — | 0120-giac-3.js |
| keptValue | 7415 | 7 | — | 0120-giac-3.js |
| applyUnc | 7424 | 10 | — | 0120-giac-3.js |
| settlePM | 7438 | 1 | — | 0120-giac-3.js |
| settleUnc | 7443 | 21 | — | 0120-giac-3.js |
| pmRight | 7482 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7483 | 1 | — | 0120-giac-3.js |
| lossKind | 7484 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7499 | 1 | — | 0120-giac-3.js |
| lossFound | 7502 | 17 | — | 0120-giac-3.js |
| settleLoss | 7521 | 31 | — | 0120-giac-3.js |
| lossPreview | 7554 | 6 | — | 0120-giac-3.js |
| decParts | 7562 | 6 | — | 0120-giac-3.js |
| sigDigits | 7569 | 1 | — | 0120-giac-3.js |
| roundSig | 7571 | 12 | — | 0120-giac-3.js |
| decAgree | 7584 | 7 | — | 0120-giac-3.js |
| curPrecision | 7592 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7596 | 1 | — | 0120-giac-3.js |
| ansBack | 7612 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7631 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7634 | 1 | — | 0120-giac-3.js |
| bigTried | 7635 | 1 | — | 0120-giac-3.js |
| hpGet | 7636 | 1 | — | 0120-giac-3.js |
| selUnc | 7640 | 5 | — | 0120-giac-3.js |
| lineUsable | 7646 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7648 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7652 | 5 | — | 0120-giac-3.js |
| refApprox | 7658 | 10 | — | 0120-giac-3.js |
| refineRefs | 7672 | 30 | — | 0120-giac-3.js |
| lineAgain | 7707 | 1 | — | 0120-giac-3.js |
| bigExact | 7708 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7750 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7762 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7768 | 4 | — | 0120-giac-3.js |
| insertResult | 7773 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7811 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7820 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7822 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7828 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7829 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7837 | 1 | — | 0120-giac-3.js |
| renderHistory | 7845 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7884 | 4 | — | 0120-giac-3.js |
| drawOlder | 7888 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7903 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7907 | 12 | — | 0120-giac-3.js |
| historyItem | 7920 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7983 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8009 | 16 | — | 0120-giac-3.js |
| oneItems | 8030 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8031 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8032 | 11 | — | 0120-giac-3.js |
| oneLines | 8043 | 14 | — | 0120-giac-3.js |
| edgeFade | 8059 | 6 | — | 0120-giac-3.js |
| fadeSel | 8069 | 1 | — | 0120-giac-3.js |
| fadesIn | 8070 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8083 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8092 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8118 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8169 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8170 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8178 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8212 | 89 | — | 0120-giac-3.js |
| functionOfX | 8304 | 8 | — | 0120-giac-3.js |
| outerParens | 8313 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8332 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8391 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8401 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8411 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8424 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8428 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8440 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8451 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8454 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8474 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8480 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8481 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8488 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8515 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8535 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8648 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8690 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8879 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8944 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8976 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8996 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10108 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10120 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10143 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10150 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10168 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10180 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10191 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10253 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10292 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10410 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10452 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10459 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10460 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10473 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10474 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10475 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10481 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10507 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10515 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10581 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10623 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10632 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10641 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10650 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10660 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10674 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10690 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10695 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10707 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10708 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10709 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10711 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10714 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10721 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10733 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10734 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10736 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10745 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10748 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10759 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10760 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10777 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10792 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10793 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10795 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10842 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10860 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10868 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10889 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10890 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10901 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10914 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10948 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10962 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11116 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11125 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11143 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11152 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11173 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11179 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11200 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11206 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11216 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11231 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11263 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11268 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11307 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11332 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11376 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11443 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11451 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11471 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11476 | 14 | — | 0160-examples.js |
| runStarter | 11490 | 6 | nextOpts | 0160-examples.js |
| useExample | 11640 | 5 | — | 0160-examples.js |
| openExamples | 11645 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11679 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11714 | 7 | — | 0170-catalogs.js |
| catName | 11758 | 1 | — | 0170-catalogs.js |
| openCatalog | 11877 | 73 | — | 0170-catalogs.js |
| catalogRow | 11950 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11983 | 11 | — | 0170-catalogs.js |
| useItem | 11994 | 5 | — | 0170-catalogs.js |
| unitText | 12036 | 5 | — | 0170-catalogs.js |
| loadSugData | 12041 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12048 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12076 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12092 | 15 | — | 0170-catalogs.js |
| unitsIn | 12109 | 14 | — | 0170-catalogs.js |
| unitNote | 12123 | 1 | — | 0170-catalogs.js |
| conversionChips | 12125 | 13 | — | 0170-catalogs.js |
| nameChips | 12140 | 40 | — | 0170-catalogs.js |
| unitCategory | 12181 | 4 | — | 0170-catalogs.js |
| showSuggest | 12185 | 11 | — | 0170-catalogs.js |
| applySuggest | 12197 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12218 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12260 | 62 | — | 0170-catalogs.js |
| argContext | 12327 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12345 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12381 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12409 | 1 | — | 0180-plot.js |
| topParts | 12411 | 12 | — | 0180-plot.js |
| topEquals | 12424 | 9 | — | 0180-plot.js |
| lineItems | 12436 | 28 | — | 0180-plot.js |
| equal2dKey | 12468 | 1 | — | 0180-plot.js |
| equal2dFor | 12469 | 9 | — | 0180-plot.js |
| plotItems | 12478 | 7 | — | 0180-plot.js |
| itemDefines | 12488 | 1 | — | 0180-plot.js |
| boxKind | 12502 | 1 | — | 0180-plot.js |
| tRange | 12504 | 1 | — | 0180-plot.js |
| sampleCurve | 12506 | 27 | — | 0180-plot.js |
| marchCells | 12535 | 48 | — | 0180-plot.js |
| gridAxis | 12583 | 1 | — | 0180-plot.js |
| computeImplicit | 12585 | 50 | — | 0180-plot.js |
| implicitWindow | 12636 | 8 | — | 0180-plot.js |
| shownExpr | 12647 | 1 | — | 0180-plot.js |
| setItems | 12648 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12688 | 1 | — | 0190-sliders.js |
| sliderLetters | 12690 | 13 | — | 0190-sliders.js |
| withSliders | 12704 | 4 | — | 0190-sliders.js |
| sliderOf | 12711 | 9 | — | 0190-sliders.js |
| sliderSet | 12720 | 5 | — | 0190-sliders.js |
| sliderNum | 12726 | 5 | — | 0190-sliders.js |
| sliderValues | 12731 | 5 | — | 0190-sliders.js |
| sliderShown | 12736 | 1 | — | 0190-sliders.js |
| sliderBox | 12739 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12865 | 22 | — | 0190-sliders.js |
| sliderGif | 12889 | 39 | — | 0190-sliders.js |
| frameWithBand | 12929 | 12 | — | 0190-sliders.js |
| closedCurve | 12943 | 6 | — | 0190-sliders.js |
| selfCrossings | 12955 | 35 | — | 0190-sliders.js |
| crossesItself | 12990 | 38 | — | 0190-sliders.js |
| overlapShare | 13031 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13067 | 1 | — | 0190-sliders.js |
| curveValue | 13068 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13082 | 23 | — | 0190-sliders.js |
| computeCurves | 13105 | 9 | — | 0190-sliders.js |
| curvesBox | 13115 | 8 | — | 0190-sliders.js |
| drawCurves | 13123 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13143 | 10 | — | 0190-sliders.js |
| openPlot | 13153 | 197 | — | 0190-sliders.js |
| openPlotWith | 13358 | 30 | — | 0190-sliders.js |
| askEngine | 13394 | 4 | — | 0190-sliders.js |
| numValue | 13402 | 4 | — | 0190-sliders.js |
| exactText | 13407 | 4 | — | 0190-sliders.js |
| applyPending | 13412 | 45 | — | 0190-sliders.js |
| compute | 13457 | 92 | — | 0190-sliders.js |
| autoView | 13549 | 50 | — | 0190-sliders.js |
| ctlRoom | 13600 | 4 | — | 0190-sliders.js |
| withoutRoom | 13605 | 5 | — | 0190-sliders.js |
| gifRoom | 13611 | 5 | — | 0190-sliders.js |
| niceStep | 13616 | 6 | — | 0190-sliders.js |
| engineNum | 13623 | 3 | — | 0190-sliders.js |
| fmt | 13627 | 7 | — | 0190-sliders.js |
| gridValues | 13636 | 8 | — | 0190-sliders.js |
| viewOk | 13645 | 4 | — | 0190-sliders.js |
| draw | 13649 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13760 | 27 | — | 0190-sliders.js |
| shortValue | 13789 | 10 | — | 0190-sliders.js |
| zoom | 13799 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13830 | 134 | — | 0190-sliders.js |
| showPoint | 13964 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13990 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14039 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14040 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14045 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14061 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14065 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14066 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14081 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14108 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14118 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14139 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14198 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14207 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14218 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14229 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14240 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14264 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14277 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14298 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14305 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14312 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14331 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14349 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14351 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14364 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14393 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14398 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14411 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14421 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14440 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14463 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14469 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14476 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14495 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14521 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14533 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14546 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14553 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14554 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14556 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14557 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14563 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14580 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14607 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14675 | 56 | — | 0230-area.js |
| syncAreaBox | 14732 | 8 | — | 0230-area.js |
| setAreaOpen | 14742 | 11 | — | 0230-area.js |
| revToggled | 14755 | 11 | — | 0230-area.js |
| revFailed | 14774 | 6 | — | 0230-area.js |
| revLit | 14780 | 1 | — | 0230-area.js |
| revTo3d | 14781 | 25 | — | 0230-area.js |
| revHint | 14808 | 5 | — | 0230-area.js |
| revReady | 14815 | 7 | — | 0230-area.js |
| buildShapes | 14826 | 27 | — | 0230-area.js |
| buildShapes2d | 14853 | 1 | — | 0230-area.js |
| drawShape2d | 14856 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14867 | 19 | — | 0230-area.js |
| areaG | 14886 | 1 | — | 0230-area.js |
| areaTyped | 14890 | 1 | — | 0230-area.js |
| areaPairChanged | 14891 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14958 | 16 | — | 0230-area.js |
| findCrossings | 14976 | 32 | — | 0230-area.js |
| niceNumber | 15010 | 14 | — | 0230-area.js |
| short | 15024 | 1 | — | 0230-area.js |
| numberPart | 15026 | 4 | — | 0230-area.js |
| splitRoots | 15031 | 8 | — | 0230-area.js |
| computeArea | 15042 | 10 | — | 0230-area.js |
| areaKey | 15053 | 4 | — | 0230-area.js |
| showAreaMode | 15057 | 7 | — | 0230-area.js |
| setAreaMode | 15064 | 11 | — | 0230-area.js |
| revealArea | 15076 | 9 | — | 0230-area.js |
| computeAreaOnly | 15086 | 72 | — | 0230-area.js |
| numberPartVec | 15158 | 1 | — | 0230-area.js |
| seriesY | 15161 | 11 | — | 0230-area.js |
| drawArea | 15172 | 88 | — | 0230-area.js |
| fmtK | 15261 | 5 | — | 0230-area.js |
| revState | 15267 | 4 | — | 0230-area.js |
| revUndoable | 15271 | 12 | — | 0230-area.js |
| revRestore | 15283 | 7 | — | 0230-area.js |
| revOpen | 15291 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15310 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15311 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15313 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15318 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15328 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15331 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15344 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15378 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15385 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15393 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15413 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15423 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15427 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15482 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15484 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15622 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15649 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15729 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15873 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15905 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15918 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15934 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15935 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15937 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15949 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15962 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15969 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15973 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15984 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16190 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16207 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16373 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16391 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16394 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16418 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16438 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16445 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16470 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16483 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16549 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16663 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16698 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16711 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16741 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16763 | 1 | — | 0260-volume.js |
| shapeTo3d | 16765 | 7 | — | 0260-volume.js |
| buildVolume3d | 16772 | 143 | — | 0260-volume.js |
| volumeAuto | 16917 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16929 | 6 | — | 0260-volume.js |
| drawSphere | 16937 | 25 | — | 0260-volume.js |
| clearVolume | 16963 | 8 | — | 0260-volume.js |
| setVolumeShade | 16973 | 15 | — | 0260-volume.js |
| solidNow | 16996 | 7 | — | 0260-volume.js |
| showSolidValues | 17003 | 17 | — | 0260-volume.js |
| solidRefresh | 17021 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17026 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17033 | 30 | — | 0260-volume.js |
| volumeSetup | 17064 | 10 | — | 0260-volume.js |
| realRegion | 17084 | 9 | — | 0260-volume.js |
| findRealRegion | 17093 | 58 | — | 0260-volume.js |
| signChanges | 17152 | 9 | — | 0260-volume.js |
| polar | 17161 | 1 | — | 0260-volume.js |
| regionExpr | 17164 | 6 | — | 0260-volume.js |
| regionNumeric | 17172 | 10 | — | 0260-volume.js |
| regionDigits | 17183 | 1 | — | 0260-volume.js |
| regionExact | 17189 | 1 | — | 0260-volume.js |
| regionIntegral | 17192 | 9 | — | 0260-volume.js |
| aboutValue | 17202 | 1 | — | 0260-volume.js |
| computeVolume | 17205 | 32 | — | 0260-volume.js |
| encOffer | 17240 | 9 | — | 0260-volume.js |
| computeSurface | 17251 | 64 | — | 0260-volume.js |
| encD | 17338 | 1 | — | 0260-volume.js |
| encGrid | 17340 | 5 | — | 0260-volume.js |
| encParts | 17346 | 22 | — | 0260-volume.js |
| encEdge | 17370 | 14 | — | 0260-volume.js |
| nearSimples | 17385 | 12 | — | 0260-volume.js |
| nearSimple | 17397 | 1 | — | 0260-volume.js |
| shiftSq | 17399 | 1 | — | 0260-volume.js |
| encValues | 17401 | 1 | — | 0260-volume.js |
| encRound | 17403 | 39 | — | 0260-volume.js |
| encRect | 17444 | 33 | — | 0260-volume.js |
| encSum | 17479 | 28 | — | 0260-volume.js |
| encNumeric | 17509 | 6 | — | 0260-volume.js |
| encText | 17516 | 12 | — | 0260-volume.js |
| encExpr | 17530 | 13 | — | 0260-volume.js |
| encIntegral | 17545 | 20 | — | 0260-volume.js |
| encRegion | 17568 | 34 | — | 0260-volume.js |
| computeEnclosed | 17603 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17693 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17694 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17708 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17725 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17727 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17826 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17898 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17915 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17915 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17917 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17924 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17939 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17947 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17953 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17987 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17997 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18009 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18093 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18099 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18117 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18190 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18192 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18201 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18226 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18257 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18323 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18343 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18356 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18367 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18368 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18374 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18424 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18425 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18431 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18455 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18464 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18495 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18502 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18505 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18512 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18530 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18534 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18557 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18564 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18569 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18570 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18750 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18763 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18813 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18821 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18837 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18871 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18889 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18890 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18897 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18903 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18915 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18920 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18935 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18954 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18975 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19025 | 10 | — | 0290-3d-plot-1.js |
| labText | 19036 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19039 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19040 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19051 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19066 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19071 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19090 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19105 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19134 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19136 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19138 | 1 | — | 0290-3d-plot-1.js |
| digits | 19140 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19150 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19154 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19161 | 29 | — | 0290-3d-plot-1.js |
| digText | 19191 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19200 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19202 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19204 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19208 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19220 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19300 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19309 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19325 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19332 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19501 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19528 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19557 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19578 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19590 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19603 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19616 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19676 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19679 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19708 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19786 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19817 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19859 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19905 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19912 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19918 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19927 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19932 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19938 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19939 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19940 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19944 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19945 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19946 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19954 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20006 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20030 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20087 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20117 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20148 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20172 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20179 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20234 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20241 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20452 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20471 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20514 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20517 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20518 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20520 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20524 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20530 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20645 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20693 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20713 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20848 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20861 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20918 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21039 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21204 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21247 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21447 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21468 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21470 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21481 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21500 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21531 | 1 | — | 0310-3d-plot-3.js |
| pp | 21533 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21536 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21543 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21553 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21560 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21598 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21638 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21646 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21653 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21683 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21685 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21692 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21709 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21723 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21798 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21913 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21983 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22012 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22065 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22090 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22149 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22161 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22413 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22417 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23200 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23213 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23234 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23265 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23485 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23486 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23488 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23497 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23498 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23500 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23503 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23504 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23510 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23521 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23522 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23535 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23568 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23580 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23600 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23623 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23647 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23668 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23683 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23703 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23728 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23738 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23761 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23790 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24314 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24320 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24322 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24341 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24399 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24403 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24409 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24417 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24429 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24631 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24634 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24637 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24638 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24639 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24665 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24672 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24684 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24693 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24713 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24736 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24742 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24746 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24765 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24803 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24847 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24881 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24883 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24884 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24890 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24892 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24904 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24917 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24929 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24940 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24959 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24972 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24994 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25001 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25013 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25018 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25063 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25091 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25106 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25143 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25211 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25422 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25447 | 14 | — | 0380-user-definitions.js |
| noteNames | 25462 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25478 | 26 | — | 0380-user-definitions.js |
| renameDef | 25508 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25517 | 1 | — | 0380-user-definitions.js |
| openDefs | 25518 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25665 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25673 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25692 | 9 | — | 0390-exchange-rates.js |
| openRates | 25701 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25735 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25745 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25746 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25755 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25766 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25776 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25820 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25840 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25851 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25864 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25877 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25878 | 28 | — | 0400-history-search-selection.js |
| selKey | 25911 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25912 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25936 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25961 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25969 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25997 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26005 | 12 | — | 0400-history-search-selection.js |
| selMore | 26017 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26090 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26095 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26107 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26108 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26124 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26133 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26158 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26183 | 12 | — | 0410-memory-keys.js |
| showMemory | 26195 | 6 | — | 0410-memory-keys.js |
| memOp | 26207 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26224 | 3 | — | 0410-memory-keys.js |
| memAdd | 26227 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26277 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26294 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26304 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26310 | 5 | — | 0420-what-is-new.js |
| closeNews | 26317 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26318 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26363 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26386 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26387 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26390 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26401 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26403 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26432 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26442 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26447 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26456 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26506 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26508 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26524 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26533 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26542 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26560 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26582 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26600 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26609 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26626 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26629 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26635 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26644 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26654 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26665 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26688 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26709 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26710 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26724 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26730 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26736 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26751 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26855 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26862 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26890 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26896 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26905 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26912 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26921 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26926 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26931 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26932 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26933 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26942 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26947 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26958 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26965 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26989 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26992 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27009 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27040 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27047 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27050 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27053 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27057 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27068 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27087 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27302 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27320 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27322 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27330 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27333 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27342 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27349 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27356 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27384 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27385 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27389 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27401 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27415 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27477 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27510 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27599 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27612 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27645 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27708 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27710 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27746 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27756 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27759 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27763 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27764 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27774 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27775 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27777 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27779 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27792 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27798 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27801 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27802 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27806 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27867 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27877 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27887 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27990 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28065 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28115 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28188 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28228 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28233 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28239 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28297 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28306 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28326 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28333 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28334 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28380 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28395 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28399 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28405 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28411 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28457 | 1 | — | 0450-conversion.js |
| fuelFrom | 28458 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28461 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28480 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28482 | 5 | — | 0460-statistics-1.js |
| statNum | 28488 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28503 | 5 | — | 0460-statistics-1.js |
| statVal | 28512 | 4 | — | 0460-statistics-1.js |
| statPlain | 28524 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28535 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28547 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28559 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28572 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28579 | 4 | — | 0460-statistics-1.js |
| statMedian | 28589 | 1 | — | 0460-statistics-1.js |
| statSum | 28593 | 5 | — | 0460-statistics-1.js |
| statOne | 28599 | 17 | — | 0460-statistics-1.js |
| allSame | 28619 | 1 | — | 0460-statistics-1.js |
| statLine | 28622 | 17 | — | 0460-statistics-1.js |
| statR2 | 28641 | 10 | — | 0460-statistics-1.js |
| statModels | 28652 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28771 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28781 | 14 | — | 0460-statistics-1.js |
| slipKey | 28823 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28825 | 155 | — | 0460-statistics-1.js |
| importDecode | 28995 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29012 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29033 | 7 | — | 0460-statistics-1.js |
| importParse | 29041 | 33 | — | 0460-statistics-1.js |
| importFailText | 29074 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29085 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29100 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29175 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29199 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29205 | 2 | — | 0460-statistics-1.js |
| noteWord | 29209 | 1 | — | 0460-statistics-1.js |
| noteUses | 29211 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29225 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29892 | 9 | — | 0460-statistics-1.js |
| DISTS | 29902 | 7 | — | 0460-statistics-1.js |
| distCheck | 29911 | 7 | — | 0460-statistics-1.js |
| distPdf | 29919 | 14 | — | 0460-statistics-1.js |
| distMoments | 29954 | 7 | — | 0470-statistics-2.js |
| distRange | 29961 | 8 | — | 0470-statistics-2.js |
| distExpr | 29975 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29992 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30035 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30063 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30079 | 8 | — | 0470-statistics-2.js |
| tickNum | 30087 | 1 | — | 0470-statistics-2.js |
| binStep | 30091 | 10 | — | 0470-statistics-2.js |
| statPoly | 30102 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30123 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30125 | 1 | — | 0470-statistics-2.js |
| statsNow | 30131 | 1 | — | 0470-statistics-2.js |
| statsWith | 30138 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30150 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30173 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30187 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30924 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31289 | 1 | — | 0480-tools-1.js |
| toolMatches | 31290 | 6 | — | 0480-tools-1.js |
| toolTexts | 31301 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31314 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31323 | 4 | — | 0480-tools-1.js |
| toolMoment | 31332 | 1 | — | 0480-tools-1.js |
| toolCopy | 31333 | 1 | — | 0480-tools-1.js |
| toolKeep | 31334 | 1 | — | 0480-tools-1.js |
| toolMemo | 31336 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31337 | 1 | — | 0480-tools-1.js |
| itApi | 31338 | 8 | — | 0480-tools-1.js |
| loadCAD | 31347 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31353 | 4 | — | 0480-tools-1.js |
| cadApi | 31357 | 12 | — | 0480-tools-1.js |
| openCAD | 31369 | 4 | — | 0480-tools-1.js |
| pickCad | 31375 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31400 | 8 | — | 0480-tools-1.js |
| cadArrived | 31408 | 26 | — | 0480-tools-1.js |
| loadAR | 31435 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31438 | 4 | — | 0480-tools-1.js |
| arApi | 31444 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31451 | 3 | — | 0480-tools-1.js |
| loadTech | 31457 | 4 | — | 0480-tools-1.js |
| jsonOf | 31461 | 1 | — | 0480-tools-1.js |
| techApi | 31462 | 23 | — | 0480-tools-1.js |
| openTech | 31485 | 3 | — | 0480-tools-1.js |
| addToolLine | 31490 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31503 | 1 | — | 0480-tools-1.js |
| itKindOf | 31508 | 15 | — | 0480-tools-1.js |
| itWork | 31523 | 4 | — | 0480-tools-1.js |
| itPreview | 31528 | 8 | — | 0480-tools-1.js |
| itCommit | 31537 | 8 | — | 0480-tools-1.js |
| updateItBand | 31548 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31564 | 3 | — | 0480-tools-1.js |
| useTool | 31567 | 11 | — | 0480-tools-1.js |
| toolRow | 31578 | 5 | — | 0480-tools-1.js |
| openTools | 31583 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31626 | 2 | — | 0480-tools-1.js |
| PV | 31629 | 23 | — | 0480-tools-1.js |
| PHYS | 31654 | 144 | — | 0480-tools-1.js |
| sigDigits | 31799 | 8 | — | 0480-tools-1.js |
| sigRound | 31809 | 13 | — | 0480-tools-1.js |
| unitShow | 31823 | 1 | — | 0480-tools-1.js |
| supNum | 31824 | 1 | — | 0480-tools-1.js |
| unitDim | 31827 | 8 | — | 0480-tools-1.js |
| physValue | 31837 | 11 | — | 0480-tools-1.js |
| physParse | 31849 | 6 | — | 0480-tools-1.js |
| physSolve | 31856 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31896 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32095 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32096 | 1 | — | 0480-tools-1.js |
| prRng | 32099 | 5 | — | 0480-tools-1.js |
| prGcd | 32104 | 1 | — | 0480-tools-1.js |
| prQ | 32105 | 1 | — | 0480-tools-1.js |
| prQtext | 32106 | 1 | — | 0480-tools-1.js |
| prPoly | 32109 | 9 | — | 0480-tools-1.js |
| prMake | 32119 | 75 | — | 0480-tools-1.js |
| prSteps | 32195 | 1 | — | 0480-tools-1.js |
| prAsk | 32196 | 6 | — | 0480-tools-1.js |
| prAnswer | 32203 | 8 | — | 0480-tools-1.js |
| prParts | 32212 | 7 | — | 0480-tools-1.js |
| prJudge | 32220 | 23 | — | 0480-tools-1.js |
| prHint | 32244 | 11 | — | 0480-tools-1.js |
| prRedo | 32255 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32256 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32257 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32261 | 2 | — | 0480-tools-1.js |
| prIsIT | 32263 | 1 | — | 0480-tools-1.js |
| prSub | 32264 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32265 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32266 | 76 | — | 0480-tools-1.js |
| prAskIT | 32342 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32368 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32380 | 18 | — | 0480-tools-1.js |
| prHintIT | 32399 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32427 | 32 | — | 0480-tools-1.js |
| itGoName | 32575 | 6 | — | 0490-tools-2.js |
| itGo | 32581 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32586 | 23 | — | 0490-tools-2.js |
| openITIndex | 32609 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32623 | 13 | — | 0490-tools-2.js |
| prPrint | 32636 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32646 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32756 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32840 | 1 | — | 0490-tools-2.js |
| cardOf | 32849 | 1 | — | 0490-tools-2.js |
| levelName | 32850 | 1 | — | 0490-tools-2.js |
| openLearn | 32851 | 30 | — | 0490-tools-2.js |
| cardGraph | 32882 | 34 | — | 0490-tools-2.js |
| cardExample | 32919 | 18 | — | 0490-tools-2.js |
| cardSection | 32937 | 1 | — | 0490-tools-2.js |
| symLearned | 32954 | 1 | — | 0490-tools-2.js |
| symDictInto | 32955 | 26 | — | 0490-tools-2.js |
| symExample | 32983 | 5 | — | 0490-tools-2.js |
| symSlider | 32989 | 25 | — | 0490-tools-2.js |
| openSymCard | 33015 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33042 | 33 | — | 0490-tools-2.js |
| openCard | 33076 | 34 | — | 0490-tools-2.js |
| autoArgs | 33111 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33121 | 27 | — | 0490-tools-2.js |
| keyWhere | 33152 | 8 | — | 0490-tools-2.js |
| howShown | 33160 | 1 | — | 0490-tools-2.js |
| howGo | 33161 | 1 | — | 0490-tools-2.js |
| howRow | 33162 | 9 | — | 0490-tools-2.js |
| cardForLine | 33172 | 24 | — | 0490-tools-2.js |
| cardKeys | 33197 | 1 | — | 0490-tools-2.js |
| cardHow | 33202 | 7 | — | 0490-tools-2.js |
| lsE | 33210 | 1 | — | 0490-tools-2.js |
| lsS | 33211 | 1 | — | 0490-tools-2.js |
| lessonFill | 33222 | 10 | — | 0490-tools-2.js |
| prHow | 33233 | 1 | — | 0490-tools-2.js |
| unitSheet | 33236 | 10 | — | 0490-tools-2.js |
| newestLine | 33249 | 1 | — | 0490-tools-2.js |
| openToolId | 33250 | 1 | — | 0490-tools-2.js |
| open3dTry | 33251 | 7 | — | 0490-tools-2.js |
| needLine | 33258 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33259 | 36 | — | 0490-tools-2.js |
| openAppCard | 33295 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33314 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33319 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33327 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33339 | 8 | — | 0500-lists.js |
| openLists | 33347 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33357 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33416 | 2 | — | 0510-result-actions.js |
| copyActs | 33418 | 1 | — | 0510-result-actions.js |
| valueSheet | 33419 | 6 | — | 0510-result-actions.js |
| resultSheet | 33427 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33441 | 7 | — | 0510-result-actions.js |
| keepResult | 33453 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33620 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33822 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33859 | 10 | — | 0520-settings.js |
| fitBar | 33875 | 8 | — | 0520-settings.js |
| fitEntry | 33893 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33909 | 10 | — | 0520-settings.js |
| precisionSheet | 33920 | 14 | — | 0520-settings.js |
| cycle | 33934 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33960 | 5 | — | 0530-about.js |
| shareApp | 33966 | 6 | — | 0530-about.js |
| sendFeedback | 33974 | 9 | — | 0530-about.js |
| openAbout | 33983 | 51 | — | 0530-about.js |
| loadLicenses | 34035 | 10 | — | 0530-about.js |
| openLicenses | 34045 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34075 | 1 | — | 0540-pro.js |
| proPrompt | 34081 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34118 | 5 | — | 0540-pro.js |
| openTerms | 34126 | 1 | — | 0540-pro.js |
| cautionLine | 34132 | 4 | — | 0540-pro.js |
| joinSentences | 34137 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34142 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34154 | 1 | — | 0540-pro.js |
| PRO_LINE | 34156 | 24 | — | 0540-pro.js |
| PRO_INFO | 34181 | 32 | — | 0540-pro.js |
| proFeatures | 34217 | 7 | — | 0540-pro.js |
| proIco | 34247 | 6 | — | 0540-pro.js |
| freeFeatures | 34254 | 6 | — | 0540-pro.js |
| openPro | 34260 | 7 | — | 0540-pro.js |
| proStrip | 34271 | 18 | — | 0540-pro.js |
| fillPro | 34289 | 78 | — | 0540-pro.js |
| buyPro | 34367 | 4 | — | 0540-pro.js |
| restorePro | 34371 | 5 | — | 0540-pro.js |
| proChanged | 34377 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34393 | 30 | — | 0550-export.js |
| plainNumber | 34428 | 4 | — | 0550-export.js |
| clearHistImport | 34440 | 4 | histImport | 0550-export.js |
| importHistory | 34444 | 6 | histImport | 0550-export.js |
| csvContext | 34465 | 6 | — | 0550-export.js |
| readContext | 34471 | 13 | — | 0550-export.js |
| mapSnapshot | 34484 | 1 | — | 0550-export.js |
| fitFormOk | 34489 | 1 | — | 0550-export.js |
| histArith | 34495 | 28 | — | 0550-export.js |
| histValueOk | 34523 | 1 | — | 0550-export.js |
| histDec | 34531 | 1 | — | 0550-export.js |
| histKindCell | 34539 | 1 | — | 0550-export.js |
| histValueCell | 34546 | 1 | — | 0550-export.js |
| histSolFits | 34549 | 9 | — | 0550-export.js |
| histValueFits | 34561 | 21 | — | 0550-export.js |
| histToolFromFile | 34586 | 15 | — | 0550-export.js |
| histKeyExpr | 34602 | 1 | — | 0550-export.js |
| histFromComma | 34604 | 7 | — | 0550-export.js |
| histFromFile | 34615 | 6 | — | 0550-export.js |
| histExprFromFile | 34624 | 4 | — | 0550-export.js |
| histMinute | 34630 | 1 | — | 0550-export.js |
| histFileSame | 34643 | 23 | — | 0550-export.js |
| histAnswerKey | 34669 | 6 | — | 0550-export.js |
| histSameLine | 34678 | 2 | — | 0550-export.js |
| renumberRead | 34684 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34699 | 6 | — | 0550-export.js |
| parseHistoryFile | 34706 | 91 | — | 0550-export.js |
| histCsvKey | 34822 | 1 | — | 0550-export.js |
| readHistoryFile | 34831 | 85 | histPinned | 0550-export.js |
| historyFileText | 34920 | 1 | — | 0550-export.js |
| exportHistory | 34923 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34954 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34959 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34967 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34977 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34983 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34992 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35010 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35040 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35063 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35070 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35105 | 7 | — | 0570-back-pause.js |
| resetKeys | 35116 | 5 | — | 0570-back-pause.js |
| resetSheet | 35121 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35146 | 12 | — | 0570-back-pause.js |
| undoReady | 35160 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35164 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35166 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35169 | 7 | — | 0570-back-pause.js |
| resetAll | 35176 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35206 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35212 | 10 | — | 0570-back-pause.js |
| resetUndo | 35222 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35282 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35291 | 4 | — | 0570-back-pause.js |
| plainObj | 35295 | 1 | — | 0570-back-pause.js |
| keptInner | 35297 | 1 | — | 0570-back-pause.js |
| nameOk | 35299 | 1 | — | 0570-back-pause.js |
| textOk | 35300 | 1 | — | 0570-back-pause.js |
| defVarOk | 35301 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35302 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35305 | 2 | — | 0570-back-pause.js |
| backupValue | 35308 | 53 | — | 0570-back-pause.js |
| backupCheck | 35364 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35413 | 4 | — | 0570-back-pause.js |
| utf8Size | 35438 | 10 | — | 0570-back-pause.js |
| megabytes | 35448 | 1 | — | 0570-back-pause.js |
| groupedInt | 35449 | 1 | — | 0570-back-pause.js |
| backupOver | 35451 | 35 | — | 0570-back-pause.js |
| backupData | 35487 | 23 | — | 0570-back-pause.js |
| backupExport | 35510 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35547 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35561 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35579 | 13 | — | 0570-back-pause.js |
| backupArrived | 35593 | 7 | — | 0570-back-pause.js |
| backupSheet | 35601 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35631 | 12 | — | 0570-back-pause.js |
| backupApply | 35643 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35691 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35692 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35725 | 3 | — | 0580-boot.js |
| activeSkin | 35728 | 1 | — | 0580-boot.js |
| skinFace | 35730 | 6 | — | 0580-boot.js |
| openSettingAt | 35737 | 8 | — | 0580-boot.js |
| openThemes | 35746 | 5 | — | 0580-boot.js |
| closeSkinTip | 35756 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35757 | 21 | skinTip | 0580-boot.js |
| tellBars | 35781 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35791 | 7 | — | 0580-boot.js |
| addKeyHint | 35799 | 4 | — | 0580-boot.js |
| syncKeyHints | 35803 | 6 | — | 0580-boot.js |
| fitKeyHints | 35811 | 13 | — | 0580-boot.js |
| applyTheme | 35825 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35856 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35880 | 20 | — | 0580-boot.js |
| chooseLanguage | 35903 | 5 | — | 0580-boot.js |
| langAutoLabel | 35909 | 5 | — | 0580-boot.js |
| langAutoNote | 35914 | 1 | — | 0580-boot.js |
| setLanguage | 35915 | 25 | — | 0580-boot.js |
| boot | 35964 | 28 | — | 0580-boot.js |
| startupMark | 35997 | 8 | — | 0580-boot.js |
| startEngine | 36005 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
