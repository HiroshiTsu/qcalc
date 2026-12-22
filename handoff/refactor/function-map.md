# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,034、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22395 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30160 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29202 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23768 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22139 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5065 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27065 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25189 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15962 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33593 | 202 | settings | 0520-settings.js |
| openPlot | 13131 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21225 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24407 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31869 | 191 | tools | 0480-tools-1.js |
| openWhole | 8678 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18548 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20219 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19310 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16185 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21017 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30897 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28803 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10947 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25496 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31627 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16750 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15707 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15462 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13808 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20691 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11109 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27295 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10411 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25669 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7832 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25797 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29076 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 11989 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35662 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5042 | 3 | 2 | commit, commitWork |
| stopping | 5042 | 3 | 2 | commit, commitWork |
| skinTip | 35727 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5042 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11449 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11989 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34409 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26510 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33922 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5042 | 2 | 1 | commitWork |
| flashTimer | 5336 | 2 | 1 | flashRecorded |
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
| inputNotes | 3251 | 80 | — | 0090-elements-2.js |
| withNotes | 3332 | 10 | — | 0090-elements-2.js |
| previewFor | 3344 | 25 | — | 0090-elements-2.js |
| runPreview | 3369 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3406 | 16 | — | 0090-elements-2.js |
| shownText | 3423 | 6 | — | 0090-elements-2.js |
| displayResult | 3429 | 6 | — | 0090-elements-2.js |
| copyResultText | 3437 | 5 | — | 0090-elements-2.js |
| latexOf | 3445 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3479 | 20 | — | 0090-elements-2.js |
| ungroupText | 3501 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3507 | 4 | — | 0090-elements-2.js |
| resultText | 3511 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3522 | 40 | — | 0090-elements-2.js |
| supText | 3575 | 1 | — | 0090-elements-2.js |
| topApprox | 3577 | 13 | — | 0090-elements-2.js |
| resultLines | 3591 | 7 | — | 0090-elements-2.js |
| hasUnits | 3599 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3604 | 7 | — | 0090-elements-2.js |
| numberNodes | 3614 | 41 | — | 0090-elements-2.js |
| plainInto | 3656 | 13 | — | 0090-elements-2.js |
| groupText | 3675 | 14 | — | 0090-elements-2.js |
| mathWords | 3693 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3757 | 8 | — | 0090-elements-2.js |
| mjLoad | 3771 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3791 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3828 | 7 | — | 0090-elements-2.js |
| showResult | 3835 | 20 | — | 0090-elements-2.js |
| fitLines | 3857 | 27 | — | 0090-elements-2.js |
| mathResult | 3890 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4030 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4031 | 6 | — | 0090-elements-2.js |
| endsOpen | 4038 | 1 | — | 0090-elements-2.js |
| localMessage | 4039 | 13 | — | 0090-elements-2.js |
| sayable | 4060 | 1 | — | 0090-elements-2.js |
| POLE | 4061 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4062 | 1 | — | 0090-elements-2.js |
| typedCall | 4064 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4075 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4088 | 1 | — | 0100-giac-1.js |
| casKind | 4089 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4108 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4120 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4130 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4140 | 10 | — | 0100-giac-1.js |
| casHint | 4151 | 13 | — | 0100-giac-1.js |
| casLoad | 4167 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4171 | 9 | — | 0100-giac-1.js |
| casFailText | 4182 | 1 | — | 0100-giac-1.js |
| casPlain | 4189 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4190 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4195 | 6 | — | 0100-giac-1.js |
| casSame | 4203 | 5 | — | 0100-giac-1.js |
| casNum | 4224 | 6 | — | 0100-giac-1.js |
| casClose | 4232 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4237 | 1 | — | 0100-giac-1.js |
| listOf | 4238 | 1 | — | 0100-giac-1.js |
| casCheck | 4239 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4347 | 5 | — | 0100-giac-1.js |
| casDefinite | 4357 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4409 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4441 | 23 | — | 0100-giac-1.js |
| topSplit | 4465 | 9 | — | 0100-giac-1.js |
| casAngled | 4480 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4486 | 12 | — | 0100-giac-1.js |
| casTry | 4498 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4633 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4652 | 65 | — | 0100-giac-1.js |
| topArgs | 4718 | 10 | — | 0100-giac-1.js |
| engineForm | 4732 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4733 | 77 | — | 0100-giac-1.js |
| exactAgain | 4821 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4832 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4869 | 15 | — | 0100-giac-1.js |
| quantityName | 4884 | 1 | — | 0100-giac-1.js |
| dimText | 4886 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4898 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4903 | 25 | — | 0100-giac-1.js |
| showPreview | 4936 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4948 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4949 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4950 | 36 | — | 0100-giac-1.js |
| inchHint | 4989 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5000 | 1 | — | 0100-giac-1.js |
| symbolNote | 5003 | 20 | — | 0100-giac-1.js |
| inchNote | 5023 | 11 | — | 0100-giac-1.js |
| cutMessage | 5035 | 6 | — | 0100-giac-1.js |
| commit | 5053 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5065 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5330 | 1 | — | 0100-giac-1.js |
| keptStale | 5331 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5333 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5337 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5344 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5388 | 19 | — | 0100-giac-1.js |
| releaseKept | 5409 | 31 | kept | 0100-giac-1.js |
| keptCut | 5445 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5493 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5516 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5526 | 16 | — | 0100-giac-1.js |
| definitionMade | 5542 | 27 | — | 0100-giac-1.js |
| setInput | 5569 | 8 | — | 0100-giac-1.js |
| hasAns | 5583 | 1 | — | 0110-giac-2.js |
| ansResolved | 5584 | 13 | — | 0110-giac-2.js |
| ansAgain | 5602 | 22 | ansLater | 0110-giac-2.js |
| announce | 5647 | 7 | — | 0110-giac-2.js |
| formBoxes | 5680 | 1 | — | 0110-giac-2.js |
| cfRow | 5682 | 1 | — | 0110-giac-2.js |
| cfCol | 5683 | 1 | — | 0110-giac-2.js |
| cfOp | 5684 | 1 | — | 0110-giac-2.js |
| cfBig | 5685 | 1 | — | 0110-giac-2.js |
| cfT | 5686 | 1 | — | 0110-giac-2.js |
| cfLbl | 5687 | 1 | — | 0110-giac-2.js |
| textWidth | 5787 | 1 | — | 0110-giac-2.js |
| cfTeX | 5789 | 1 | — | 0110-giac-2.js |
| renderTeX | 5790 | 4 | — | 0110-giac-2.js |
| scanBox | 5798 | 11 | — | 0110-giac-2.js |
| boxText | 5810 | 5 | — | 0110-giac-2.js |
| isName | 5815 | 1 | — | 0110-giac-2.js |
| asUnknown | 5818 | 5 | — | 0110-giac-2.js |
| formUnknown | 5826 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5828 | 9 | — | 0110-giac-2.js |
| formVar | 5838 | 5 | — | 0110-giac-2.js |
| formValue | 5843 | 10 | — | 0110-giac-2.js |
| eqNames | 5854 | 4 | — | 0110-giac-2.js |
| countEq | 5858 | 1 | — | 0110-giac-2.js |
| formProblems | 5860 | 36 | — | 0110-giac-2.js |
| formMissing | 5897 | 9 | — | 0110-giac-2.js |
| openForm | 5907 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6028 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6090 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6114 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6164 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6168 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6203 | 7 | — | 0110-giac-2.js |
| showCellPos | 6210 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6215 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6243 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6253 | 1 | — | 0110-giac-2.js |
| buildEquations | 6254 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6288 | 2 | — | 0110-giac-2.js |
| removeEquation | 6290 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6301 | 6 | — | 0110-giac-2.js |
| eqSide | 6308 | 5 | — | 0110-giac-2.js |
| solveExpr | 6313 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6327 | 4 | — | 0110-giac-2.js |
| closeForm | 6331 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6343 | 4 | — | 0110-giac-2.js |
| focusBox | 6350 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6359 | 11 | — | 0110-giac-2.js |
| formEnter | 6373 | 17 | — | 0110-giac-2.js |
| formChanged | 6390 | 63 | — | 0110-giac-2.js |
| revealResult | 6457 | 14 | — | 0110-giac-2.js |
| formInsert | 6472 | 17 | — | 0110-giac-2.js |
| formCalculate | 6489 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6522 | 8 | — | 0110-giac-2.js |
| formRestore | 6530 | 8 | — | 0110-giac-2.js |
| formRemember | 6539 | 19 | — | 0110-giac-2.js |
| keepDraft | 6561 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6566 | 5 | — | 0110-giac-2.js |
| formStep | 6572 | 14 | — | 0110-giac-2.js |
| formClear | 6586 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6597 | 23 | — | 0110-giac-2.js |
| matrixCells | 6621 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6631 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6644 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6661 | 11 | — | 0110-giac-2.js |
| pasteValue | 6674 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6682 | 10 | — | 0110-giac-2.js |
| pastedValues | 6693 | 12 | — | 0110-giac-2.js |
| pasteText | 6707 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6713 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6780 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6789 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6818 | 27 | — | 0110-giac-2.js |
| parseBlock | 6845 | 17 | — | 0110-giac-2.js |
| formPaste | 6862 | 42 | — | 0110-giac-2.js |
| splitTop | 6906 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6917 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6960 | 8 | — | 0110-giac-2.js |
| hasX | 6974 | 1 | — | 0110-giac-2.js |
| hasVar | 6975 | 1 | — | 0110-giac-2.js |
| r6 | 6976 | 1 | — | 0110-giac-2.js |
| eqVars | 6977 | 4 | — | 0110-giac-2.js |
| formGraphable | 6981 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7001 | 11 | — | 0110-giac-2.js |
| around | 7012 | 1 | — | 0110-giac-2.js |
| pairText | 7013 | 1 | — | 0110-giac-2.js |
| formGraph | 7014 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7098 | 11 | — | 0120-giac-3.js |
| plotSystem | 7110 | 15 | — | 0120-giac-3.js |
| matrixRows | 7136 | 15 | — | 0120-giac-3.js |
| graphRoute | 7151 | 32 | — | 0120-giac-3.js |
| graphOf | 7183 | 23 | — | 0120-giac-3.js |
| graphLabel | 7207 | 2 | — | 0120-giac-3.js |
| plottable | 7214 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7223 | 1 | — | 0120-giac-3.js |
| beforeClose | 7225 | 4 | — | 0120-giac-3.js |
| selectBox | 7231 | 17 | — | 0120-giac-3.js |
| firstPart | 7250 | 5 | — | 0120-giac-3.js |
| referenceParts | 7268 | 1 | — | 0120-giac-3.js |
| referenceText | 7269 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7270 | 1 | — | 0120-giac-3.js |
| lineRefs | 7272 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7273 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7295 | 16 | — | 0120-giac-3.js |
| rowValue | 7316 | 7 | — | 0120-giac-3.js |
| insertText | 7326 | 7 | — | 0120-giac-3.js |
| wrapValue | 7333 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7347 | 7 | — | 0120-giac-3.js |
| roundHowText | 7355 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7361 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7386 | 4 | — | 0120-giac-3.js |
| halfUlp | 7391 | 5 | — | 0120-giac-3.js |
| keptValue | 7403 | 7 | — | 0120-giac-3.js |
| applyUnc | 7412 | 10 | — | 0120-giac-3.js |
| settlePM | 7426 | 1 | — | 0120-giac-3.js |
| settleUnc | 7431 | 21 | — | 0120-giac-3.js |
| pmRight | 7470 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7471 | 1 | — | 0120-giac-3.js |
| lossKind | 7472 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7487 | 1 | — | 0120-giac-3.js |
| lossFound | 7490 | 17 | — | 0120-giac-3.js |
| settleLoss | 7509 | 31 | — | 0120-giac-3.js |
| lossPreview | 7542 | 6 | — | 0120-giac-3.js |
| decParts | 7550 | 6 | — | 0120-giac-3.js |
| sigDigits | 7557 | 1 | — | 0120-giac-3.js |
| roundSig | 7559 | 12 | — | 0120-giac-3.js |
| decAgree | 7572 | 7 | — | 0120-giac-3.js |
| curPrecision | 7580 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansBack | 7600 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7619 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7622 | 1 | — | 0120-giac-3.js |
| bigTried | 7623 | 1 | — | 0120-giac-3.js |
| hpGet | 7624 | 1 | — | 0120-giac-3.js |
| selUnc | 7628 | 5 | — | 0120-giac-3.js |
| lineUsable | 7634 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7636 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7640 | 5 | — | 0120-giac-3.js |
| refApprox | 7646 | 10 | — | 0120-giac-3.js |
| refineRefs | 7660 | 30 | — | 0120-giac-3.js |
| lineAgain | 7695 | 1 | — | 0120-giac-3.js |
| bigExact | 7696 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7738 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7750 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7756 | 4 | — | 0120-giac-3.js |
| insertResult | 7761 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7799 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7808 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7810 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7816 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7817 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7825 | 1 | — | 0120-giac-3.js |
| renderHistory | 7833 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7872 | 4 | — | 0120-giac-3.js |
| drawOlder | 7876 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7891 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7895 | 12 | — | 0120-giac-3.js |
| historyItem | 7908 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7971 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7997 | 16 | — | 0120-giac-3.js |
| oneItems | 8018 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8019 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8020 | 11 | — | 0120-giac-3.js |
| oneLines | 8031 | 14 | — | 0120-giac-3.js |
| edgeFade | 8047 | 6 | — | 0120-giac-3.js |
| fadeSel | 8057 | 1 | — | 0120-giac-3.js |
| fadesIn | 8058 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8071 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8080 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8106 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8157 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8158 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8166 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8200 | 89 | — | 0120-giac-3.js |
| functionOfX | 8292 | 8 | — | 0120-giac-3.js |
| outerParens | 8301 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8320 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8379 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8389 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8399 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8412 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8416 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8428 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8439 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8442 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8462 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8468 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8469 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8476 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8503 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8523 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8636 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8678 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8867 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8932 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8964 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8984 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10096 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10108 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10131 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10134 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10138 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10155 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10156 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10168 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10179 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10241 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10280 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10395 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10437 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10444 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10445 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10458 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10459 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10460 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10466 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10492 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10500 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10566 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10608 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10617 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10626 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10635 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10645 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10659 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10675 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10680 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10692 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10693 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10694 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10696 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10699 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10706 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10718 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10719 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10721 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10730 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10733 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10744 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10745 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10762 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10777 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10778 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10780 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10827 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10845 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10853 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10874 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10875 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10886 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10899 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10933 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10947 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11101 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11110 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11128 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11137 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11158 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11164 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11185 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11191 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11201 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11216 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11248 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11253 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11292 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11311 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11355 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11422 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11430 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11450 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11455 | 14 | — | 0160-examples.js |
| runStarter | 11469 | 6 | nextOpts | 0160-examples.js |
| useExample | 11619 | 5 | — | 0160-examples.js |
| openExamples | 11624 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11658 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11693 | 7 | — | 0170-catalogs.js |
| catName | 11737 | 1 | — | 0170-catalogs.js |
| openCatalog | 11856 | 73 | — | 0170-catalogs.js |
| catalogRow | 11929 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11962 | 11 | — | 0170-catalogs.js |
| useItem | 11973 | 5 | — | 0170-catalogs.js |
| unitText | 12015 | 5 | — | 0170-catalogs.js |
| loadSugData | 12020 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12027 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12055 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12071 | 15 | — | 0170-catalogs.js |
| unitsIn | 12088 | 14 | — | 0170-catalogs.js |
| unitNote | 12102 | 1 | — | 0170-catalogs.js |
| conversionChips | 12104 | 13 | — | 0170-catalogs.js |
| nameChips | 12119 | 40 | — | 0170-catalogs.js |
| unitCategory | 12160 | 4 | — | 0170-catalogs.js |
| showSuggest | 12164 | 11 | — | 0170-catalogs.js |
| applySuggest | 12176 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12197 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12239 | 62 | — | 0170-catalogs.js |
| argContext | 12306 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12324 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12359 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12387 | 1 | — | 0180-plot.js |
| topParts | 12389 | 12 | — | 0180-plot.js |
| topEquals | 12402 | 9 | — | 0180-plot.js |
| lineItems | 12414 | 28 | — | 0180-plot.js |
| equal2dKey | 12446 | 1 | — | 0180-plot.js |
| equal2dFor | 12447 | 9 | — | 0180-plot.js |
| plotItems | 12456 | 7 | — | 0180-plot.js |
| itemDefines | 12466 | 1 | — | 0180-plot.js |
| boxKind | 12480 | 1 | — | 0180-plot.js |
| tRange | 12482 | 1 | — | 0180-plot.js |
| sampleCurve | 12484 | 27 | — | 0180-plot.js |
| marchCells | 12513 | 48 | — | 0180-plot.js |
| gridAxis | 12561 | 1 | — | 0180-plot.js |
| computeImplicit | 12563 | 50 | — | 0180-plot.js |
| implicitWindow | 12614 | 8 | — | 0180-plot.js |
| shownExpr | 12625 | 1 | — | 0180-plot.js |
| setItems | 12626 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12666 | 1 | — | 0190-sliders.js |
| sliderLetters | 12668 | 13 | — | 0190-sliders.js |
| withSliders | 12682 | 4 | — | 0190-sliders.js |
| sliderOf | 12689 | 9 | — | 0190-sliders.js |
| sliderSet | 12698 | 5 | — | 0190-sliders.js |
| sliderNum | 12704 | 5 | — | 0190-sliders.js |
| sliderValues | 12709 | 5 | — | 0190-sliders.js |
| sliderShown | 12714 | 1 | — | 0190-sliders.js |
| sliderBox | 12717 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12843 | 22 | — | 0190-sliders.js |
| sliderGif | 12867 | 39 | — | 0190-sliders.js |
| frameWithBand | 12907 | 12 | — | 0190-sliders.js |
| closedCurve | 12921 | 6 | — | 0190-sliders.js |
| selfCrossings | 12933 | 35 | — | 0190-sliders.js |
| crossesItself | 12968 | 38 | — | 0190-sliders.js |
| overlapShare | 13009 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13045 | 1 | — | 0190-sliders.js |
| curveValue | 13046 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13060 | 23 | — | 0190-sliders.js |
| computeCurves | 13083 | 9 | — | 0190-sliders.js |
| curvesBox | 13093 | 8 | — | 0190-sliders.js |
| drawCurves | 13101 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13121 | 10 | — | 0190-sliders.js |
| openPlot | 13131 | 197 | — | 0190-sliders.js |
| openPlotWith | 13336 | 30 | — | 0190-sliders.js |
| askEngine | 13372 | 4 | — | 0190-sliders.js |
| numValue | 13380 | 4 | — | 0190-sliders.js |
| exactText | 13385 | 4 | — | 0190-sliders.js |
| applyPending | 13390 | 45 | — | 0190-sliders.js |
| compute | 13435 | 92 | — | 0190-sliders.js |
| autoView | 13527 | 50 | — | 0190-sliders.js |
| ctlRoom | 13578 | 4 | — | 0190-sliders.js |
| withoutRoom | 13583 | 5 | — | 0190-sliders.js |
| gifRoom | 13589 | 5 | — | 0190-sliders.js |
| niceStep | 13594 | 6 | — | 0190-sliders.js |
| engineNum | 13601 | 3 | — | 0190-sliders.js |
| fmt | 13605 | 7 | — | 0190-sliders.js |
| gridValues | 13614 | 8 | — | 0190-sliders.js |
| viewOk | 13623 | 4 | — | 0190-sliders.js |
| draw | 13627 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13738 | 27 | — | 0190-sliders.js |
| shortValue | 13767 | 10 | — | 0190-sliders.js |
| zoom | 13777 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13808 | 134 | — | 0190-sliders.js |
| showPoint | 13942 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13968 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14017 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14018 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14023 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14039 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14043 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14044 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14059 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14086 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14096 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14117 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14169 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14174 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14176 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14185 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14196 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14207 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14218 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14242 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14255 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14276 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14290 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14309 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14329 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14342 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14371 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14376 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14399 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14418 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14441 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14447 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14454 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14473 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14499 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14511 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14524 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14531 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14532 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14534 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14535 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14541 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14558 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14585 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14653 | 56 | — | 0230-area.js |
| syncAreaBox | 14710 | 8 | — | 0230-area.js |
| setAreaOpen | 14720 | 11 | — | 0230-area.js |
| revToggled | 14733 | 11 | — | 0230-area.js |
| revFailed | 14752 | 6 | — | 0230-area.js |
| revLit | 14758 | 1 | — | 0230-area.js |
| revTo3d | 14759 | 25 | — | 0230-area.js |
| revHint | 14786 | 5 | — | 0230-area.js |
| revReady | 14793 | 7 | — | 0230-area.js |
| buildShapes | 14804 | 27 | — | 0230-area.js |
| buildShapes2d | 14831 | 1 | — | 0230-area.js |
| drawShape2d | 14834 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14845 | 19 | — | 0230-area.js |
| areaG | 14864 | 1 | — | 0230-area.js |
| areaTyped | 14868 | 1 | — | 0230-area.js |
| areaPairChanged | 14869 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14936 | 16 | — | 0230-area.js |
| findCrossings | 14954 | 32 | — | 0230-area.js |
| niceNumber | 14988 | 14 | — | 0230-area.js |
| short | 15002 | 1 | — | 0230-area.js |
| numberPart | 15004 | 4 | — | 0230-area.js |
| splitRoots | 15009 | 8 | — | 0230-area.js |
| computeArea | 15020 | 10 | — | 0230-area.js |
| areaKey | 15031 | 4 | — | 0230-area.js |
| showAreaMode | 15035 | 7 | — | 0230-area.js |
| setAreaMode | 15042 | 11 | — | 0230-area.js |
| revealArea | 15054 | 9 | — | 0230-area.js |
| computeAreaOnly | 15064 | 72 | — | 0230-area.js |
| numberPartVec | 15136 | 1 | — | 0230-area.js |
| seriesY | 15139 | 11 | — | 0230-area.js |
| drawArea | 15150 | 88 | — | 0230-area.js |
| fmtK | 15239 | 5 | — | 0230-area.js |
| revState | 15245 | 4 | — | 0230-area.js |
| revUndoable | 15249 | 12 | — | 0230-area.js |
| revRestore | 15261 | 7 | — | 0230-area.js |
| revOpen | 15269 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15288 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15289 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15291 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15296 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15306 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15309 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15322 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15356 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15363 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15371 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15391 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15401 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15405 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15460 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15462 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15600 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15627 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15707 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15851 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15883 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15896 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15912 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15913 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15915 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15927 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15940 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15947 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15951 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15962 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16168 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16185 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16351 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16369 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16372 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16396 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16416 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16423 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16448 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16461 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16527 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16641 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16676 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16689 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16719 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16741 | 1 | — | 0260-volume.js |
| shapeTo3d | 16743 | 7 | — | 0260-volume.js |
| buildVolume3d | 16750 | 143 | — | 0260-volume.js |
| volumeAuto | 16895 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16907 | 6 | — | 0260-volume.js |
| drawSphere | 16915 | 25 | — | 0260-volume.js |
| clearVolume | 16941 | 8 | — | 0260-volume.js |
| setVolumeShade | 16951 | 15 | — | 0260-volume.js |
| solidNow | 16974 | 7 | — | 0260-volume.js |
| showSolidValues | 16981 | 17 | — | 0260-volume.js |
| solidRefresh | 16999 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17004 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17011 | 30 | — | 0260-volume.js |
| volumeSetup | 17042 | 10 | — | 0260-volume.js |
| realRegion | 17062 | 9 | — | 0260-volume.js |
| findRealRegion | 17071 | 58 | — | 0260-volume.js |
| signChanges | 17130 | 9 | — | 0260-volume.js |
| polar | 17139 | 1 | — | 0260-volume.js |
| regionExpr | 17142 | 6 | — | 0260-volume.js |
| regionNumeric | 17150 | 10 | — | 0260-volume.js |
| regionDigits | 17161 | 1 | — | 0260-volume.js |
| regionExact | 17167 | 1 | — | 0260-volume.js |
| regionIntegral | 17170 | 9 | — | 0260-volume.js |
| aboutValue | 17180 | 1 | — | 0260-volume.js |
| computeVolume | 17183 | 32 | — | 0260-volume.js |
| encOffer | 17218 | 9 | — | 0260-volume.js |
| computeSurface | 17229 | 64 | — | 0260-volume.js |
| encD | 17316 | 1 | — | 0260-volume.js |
| encGrid | 17318 | 5 | — | 0260-volume.js |
| encParts | 17324 | 22 | — | 0260-volume.js |
| encEdge | 17348 | 14 | — | 0260-volume.js |
| nearSimples | 17363 | 12 | — | 0260-volume.js |
| nearSimple | 17375 | 1 | — | 0260-volume.js |
| shiftSq | 17377 | 1 | — | 0260-volume.js |
| encValues | 17379 | 1 | — | 0260-volume.js |
| encRound | 17381 | 39 | — | 0260-volume.js |
| encRect | 17422 | 33 | — | 0260-volume.js |
| encSum | 17457 | 28 | — | 0260-volume.js |
| encNumeric | 17487 | 6 | — | 0260-volume.js |
| encText | 17494 | 12 | — | 0260-volume.js |
| encExpr | 17508 | 13 | — | 0260-volume.js |
| encIntegral | 17523 | 20 | — | 0260-volume.js |
| encRegion | 17546 | 34 | — | 0260-volume.js |
| computeEnclosed | 17581 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17671 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17672 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17686 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17703 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17705 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17804 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17876 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17893 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17893 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17895 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17902 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17917 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17925 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17931 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17965 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17975 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17987 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18071 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18077 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18095 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18168 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18170 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18179 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18204 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18235 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18301 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18321 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18334 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18345 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18346 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18352 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18402 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18403 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18409 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18433 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18442 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18473 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18480 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18483 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18490 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18508 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18512 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18535 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18542 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18547 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18548 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18728 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18741 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18791 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18799 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18815 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18849 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18867 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18868 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18875 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18881 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18893 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18898 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18913 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18932 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18953 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19003 | 10 | — | 0290-3d-plot-1.js |
| labText | 19014 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19017 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19018 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19029 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19044 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19049 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19068 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19083 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19112 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19114 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19116 | 1 | — | 0290-3d-plot-1.js |
| digits | 19118 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19128 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19132 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19139 | 29 | — | 0290-3d-plot-1.js |
| digText | 19169 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19178 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19180 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19182 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19186 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19198 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19278 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19287 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19303 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19310 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19479 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19506 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19535 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19556 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19568 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19581 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19594 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19654 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19657 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19686 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19764 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19795 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19837 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19883 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19890 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19896 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19905 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19910 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19916 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19917 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19918 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19922 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19923 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19924 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19932 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19984 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20008 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20065 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20095 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20126 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20150 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20157 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20212 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20219 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20430 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20449 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20492 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20495 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20496 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20498 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20502 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20508 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20623 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20671 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20691 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20826 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20839 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20896 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21017 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21182 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21225 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21425 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21446 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21448 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21459 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21478 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21509 | 1 | — | 0310-3d-plot-3.js |
| pp | 21511 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21514 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21521 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21531 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21538 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21576 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21616 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21624 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21631 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21661 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21663 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21670 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21687 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21701 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21776 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21891 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21961 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21990 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22043 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22068 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22127 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22139 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22391 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22395 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23178 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23191 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23212 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23243 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23463 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23464 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23466 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23475 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23476 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23478 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23481 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23482 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23488 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23499 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23500 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23546 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23558 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23578 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23601 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23625 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23646 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23661 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23681 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23706 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23716 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23739 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23768 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24292 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24298 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24300 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24319 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24377 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24381 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24387 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24395 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24407 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24609 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24612 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24615 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24616 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24617 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24643 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24650 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24662 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24671 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24691 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24714 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24720 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24724 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24743 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24781 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24825 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24859 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24861 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24862 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24868 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24870 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24882 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24895 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24907 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24918 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24937 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24950 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24972 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24979 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24991 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24996 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25041 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25069 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25084 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25121 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25189 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25400 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25425 | 14 | — | 0380-user-definitions.js |
| noteNames | 25440 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25456 | 26 | — | 0380-user-definitions.js |
| renameDef | 25486 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25495 | 1 | — | 0380-user-definitions.js |
| openDefs | 25496 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25643 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25651 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25670 | 9 | — | 0390-exchange-rates.js |
| openRates | 25679 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25713 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25723 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25724 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25733 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25744 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25754 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25798 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25818 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25829 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25842 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25855 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25856 | 28 | — | 0400-history-search-selection.js |
| selKey | 25889 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25890 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25914 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25939 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25947 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25975 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25983 | 12 | — | 0400-history-search-selection.js |
| selMore | 25995 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26068 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26073 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26085 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26086 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26102 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26111 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26136 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26161 | 12 | — | 0410-memory-keys.js |
| showMemory | 26173 | 6 | — | 0410-memory-keys.js |
| memOp | 26185 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26202 | 3 | — | 0410-memory-keys.js |
| memAdd | 26205 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26255 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26272 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26282 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26288 | 5 | — | 0420-what-is-new.js |
| closeNews | 26295 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26296 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26341 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26364 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26365 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26368 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26379 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26381 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26410 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26420 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26425 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26434 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26484 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26486 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26502 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26511 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26520 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26538 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26560 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26578 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26587 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26604 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26607 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26613 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26622 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26632 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26643 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26666 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26687 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26688 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26702 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26708 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26714 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26729 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26833 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26840 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26868 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26874 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26883 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26890 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26899 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26904 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26909 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26910 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26911 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26920 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26925 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26936 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26943 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26967 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26970 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26987 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27018 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27025 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27028 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27031 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27035 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27046 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27065 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27280 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27298 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27300 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27308 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27311 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27320 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27327 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27334 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27362 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27363 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27367 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27379 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27393 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27455 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27488 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27577 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27590 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27623 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27686 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27688 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27724 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27734 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27751 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27752 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27757 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27770 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27780 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27784 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27845 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27855 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27865 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27968 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28043 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28093 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28166 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28206 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28211 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28217 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28275 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28284 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28304 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28305 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28306 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28308 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28312 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28358 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28373 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28377 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28383 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28389 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28435 | 1 | — | 0450-conversion.js |
| fuelFrom | 28436 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28439 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28458 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28460 | 5 | — | 0460-statistics-1.js |
| statNum | 28466 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28481 | 5 | — | 0460-statistics-1.js |
| statVal | 28490 | 4 | — | 0460-statistics-1.js |
| statPlain | 28502 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28513 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28525 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28537 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28550 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28557 | 4 | — | 0460-statistics-1.js |
| statMedian | 28567 | 1 | — | 0460-statistics-1.js |
| statSum | 28571 | 5 | — | 0460-statistics-1.js |
| statOne | 28577 | 17 | — | 0460-statistics-1.js |
| allSame | 28597 | 1 | — | 0460-statistics-1.js |
| statLine | 28600 | 17 | — | 0460-statistics-1.js |
| statR2 | 28619 | 10 | — | 0460-statistics-1.js |
| statModels | 28630 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28749 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28759 | 14 | — | 0460-statistics-1.js |
| slipKey | 28801 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28803 | 155 | — | 0460-statistics-1.js |
| importDecode | 28973 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28990 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29011 | 7 | — | 0460-statistics-1.js |
| importParse | 29019 | 33 | — | 0460-statistics-1.js |
| importFailText | 29052 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29063 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29078 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29153 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29177 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29183 | 2 | — | 0460-statistics-1.js |
| noteWord | 29186 | 1 | — | 0460-statistics-1.js |
| noteUses | 29188 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29202 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29865 | 9 | — | 0460-statistics-1.js |
| DISTS | 29875 | 7 | — | 0460-statistics-1.js |
| distCheck | 29884 | 7 | — | 0460-statistics-1.js |
| distPdf | 29892 | 14 | — | 0460-statistics-1.js |
| distMoments | 29927 | 7 | — | 0470-statistics-2.js |
| distRange | 29934 | 8 | — | 0470-statistics-2.js |
| distExpr | 29948 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29965 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30008 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30036 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30052 | 8 | — | 0470-statistics-2.js |
| tickNum | 30060 | 1 | — | 0470-statistics-2.js |
| binStep | 30064 | 10 | — | 0470-statistics-2.js |
| statPoly | 30075 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30096 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30098 | 1 | — | 0470-statistics-2.js |
| statsNow | 30104 | 1 | — | 0470-statistics-2.js |
| statsWith | 30111 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30123 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30146 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30160 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30897 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31262 | 1 | — | 0480-tools-1.js |
| toolMatches | 31263 | 6 | — | 0480-tools-1.js |
| toolTexts | 31274 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31287 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31296 | 4 | — | 0480-tools-1.js |
| toolMoment | 31305 | 1 | — | 0480-tools-1.js |
| toolCopy | 31306 | 1 | — | 0480-tools-1.js |
| toolKeep | 31307 | 1 | — | 0480-tools-1.js |
| toolMemo | 31309 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31310 | 1 | — | 0480-tools-1.js |
| itApi | 31311 | 8 | — | 0480-tools-1.js |
| loadCAD | 31320 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31326 | 4 | — | 0480-tools-1.js |
| cadApi | 31330 | 12 | — | 0480-tools-1.js |
| openCAD | 31342 | 4 | — | 0480-tools-1.js |
| pickCad | 31348 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31373 | 8 | — | 0480-tools-1.js |
| cadArrived | 31381 | 26 | — | 0480-tools-1.js |
| loadAR | 31408 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31411 | 4 | — | 0480-tools-1.js |
| arApi | 31417 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31424 | 3 | — | 0480-tools-1.js |
| loadTech | 31430 | 4 | — | 0480-tools-1.js |
| jsonOf | 31434 | 1 | — | 0480-tools-1.js |
| techApi | 31435 | 23 | — | 0480-tools-1.js |
| openTech | 31458 | 3 | — | 0480-tools-1.js |
| addToolLine | 31463 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31476 | 1 | — | 0480-tools-1.js |
| itKindOf | 31481 | 15 | — | 0480-tools-1.js |
| itWork | 31496 | 4 | — | 0480-tools-1.js |
| itPreview | 31501 | 8 | — | 0480-tools-1.js |
| itCommit | 31510 | 8 | — | 0480-tools-1.js |
| updateItBand | 31521 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31537 | 3 | — | 0480-tools-1.js |
| useTool | 31540 | 11 | — | 0480-tools-1.js |
| toolRow | 31551 | 5 | — | 0480-tools-1.js |
| openTools | 31556 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31599 | 2 | — | 0480-tools-1.js |
| PV | 31602 | 23 | — | 0480-tools-1.js |
| PHYS | 31627 | 144 | — | 0480-tools-1.js |
| sigDigits | 31772 | 8 | — | 0480-tools-1.js |
| sigRound | 31782 | 13 | — | 0480-tools-1.js |
| unitShow | 31796 | 1 | — | 0480-tools-1.js |
| supNum | 31797 | 1 | — | 0480-tools-1.js |
| unitDim | 31800 | 8 | — | 0480-tools-1.js |
| physValue | 31810 | 11 | — | 0480-tools-1.js |
| physParse | 31822 | 6 | — | 0480-tools-1.js |
| physSolve | 31829 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31869 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32068 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32069 | 1 | — | 0480-tools-1.js |
| prRng | 32072 | 5 | — | 0480-tools-1.js |
| prGcd | 32077 | 1 | — | 0480-tools-1.js |
| prQ | 32078 | 1 | — | 0480-tools-1.js |
| prQtext | 32079 | 1 | — | 0480-tools-1.js |
| prPoly | 32082 | 9 | — | 0480-tools-1.js |
| prMake | 32092 | 75 | — | 0480-tools-1.js |
| prSteps | 32168 | 1 | — | 0480-tools-1.js |
| prAsk | 32169 | 6 | — | 0480-tools-1.js |
| prAnswer | 32176 | 8 | — | 0480-tools-1.js |
| prParts | 32185 | 7 | — | 0480-tools-1.js |
| prJudge | 32193 | 23 | — | 0480-tools-1.js |
| prHint | 32217 | 11 | — | 0480-tools-1.js |
| prRedo | 32228 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32229 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32230 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32234 | 2 | — | 0480-tools-1.js |
| prIsIT | 32236 | 1 | — | 0480-tools-1.js |
| prSub | 32237 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32238 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32239 | 76 | — | 0480-tools-1.js |
| prAskIT | 32315 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32341 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32353 | 18 | — | 0480-tools-1.js |
| prHintIT | 32372 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32400 | 32 | — | 0480-tools-1.js |
| itGoName | 32548 | 6 | — | 0490-tools-2.js |
| itGo | 32554 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32559 | 23 | — | 0490-tools-2.js |
| openITIndex | 32582 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32596 | 13 | — | 0490-tools-2.js |
| prPrint | 32609 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32619 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32729 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32813 | 1 | — | 0490-tools-2.js |
| cardOf | 32822 | 1 | — | 0490-tools-2.js |
| levelName | 32823 | 1 | — | 0490-tools-2.js |
| openLearn | 32824 | 30 | — | 0490-tools-2.js |
| cardGraph | 32855 | 34 | — | 0490-tools-2.js |
| cardExample | 32892 | 18 | — | 0490-tools-2.js |
| cardSection | 32910 | 1 | — | 0490-tools-2.js |
| symLearned | 32927 | 1 | — | 0490-tools-2.js |
| symDictInto | 32928 | 26 | — | 0490-tools-2.js |
| symExample | 32956 | 5 | — | 0490-tools-2.js |
| symSlider | 32962 | 25 | — | 0490-tools-2.js |
| openSymCard | 32988 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33015 | 33 | — | 0490-tools-2.js |
| openCard | 33049 | 34 | — | 0490-tools-2.js |
| autoArgs | 33084 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33094 | 27 | — | 0490-tools-2.js |
| keyWhere | 33125 | 8 | — | 0490-tools-2.js |
| howShown | 33133 | 1 | — | 0490-tools-2.js |
| howGo | 33134 | 1 | — | 0490-tools-2.js |
| howRow | 33135 | 9 | — | 0490-tools-2.js |
| cardForLine | 33145 | 24 | — | 0490-tools-2.js |
| cardKeys | 33170 | 1 | — | 0490-tools-2.js |
| cardHow | 33175 | 7 | — | 0490-tools-2.js |
| lsE | 33183 | 1 | — | 0490-tools-2.js |
| lsS | 33184 | 1 | — | 0490-tools-2.js |
| lessonFill | 33195 | 10 | — | 0490-tools-2.js |
| prHow | 33206 | 1 | — | 0490-tools-2.js |
| unitSheet | 33209 | 10 | — | 0490-tools-2.js |
| newestLine | 33222 | 1 | — | 0490-tools-2.js |
| openToolId | 33223 | 1 | — | 0490-tools-2.js |
| open3dTry | 33224 | 7 | — | 0490-tools-2.js |
| needLine | 33231 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33232 | 36 | — | 0490-tools-2.js |
| openAppCard | 33268 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33287 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33292 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33300 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33312 | 8 | — | 0500-lists.js |
| openLists | 33320 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33330 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33389 | 2 | — | 0510-result-actions.js |
| copyActs | 33391 | 1 | — | 0510-result-actions.js |
| valueSheet | 33392 | 6 | — | 0510-result-actions.js |
| resultSheet | 33400 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33414 | 7 | — | 0510-result-actions.js |
| keepResult | 33426 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33593 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33795 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33831 | 10 | — | 0520-settings.js |
| fitBar | 33847 | 8 | — | 0520-settings.js |
| fitEntry | 33865 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33881 | 10 | — | 0520-settings.js |
| precisionSheet | 33892 | 14 | — | 0520-settings.js |
| cycle | 33906 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33932 | 5 | — | 0530-about.js |
| shareApp | 33938 | 6 | — | 0530-about.js |
| sendFeedback | 33946 | 9 | — | 0530-about.js |
| openAbout | 33955 | 51 | — | 0530-about.js |
| loadLicenses | 34007 | 10 | — | 0530-about.js |
| openLicenses | 34017 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34047 | 1 | — | 0540-pro.js |
| proPrompt | 34053 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34090 | 5 | — | 0540-pro.js |
| openTerms | 34098 | 1 | — | 0540-pro.js |
| cautionLine | 34104 | 4 | — | 0540-pro.js |
| joinSentences | 34109 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34114 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34126 | 1 | — | 0540-pro.js |
| PRO_LINE | 34128 | 24 | — | 0540-pro.js |
| PRO_INFO | 34153 | 32 | — | 0540-pro.js |
| proFeatures | 34189 | 7 | — | 0540-pro.js |
| proIco | 34219 | 6 | — | 0540-pro.js |
| freeFeatures | 34226 | 6 | — | 0540-pro.js |
| openPro | 34232 | 7 | — | 0540-pro.js |
| proStrip | 34243 | 18 | — | 0540-pro.js |
| fillPro | 34261 | 78 | — | 0540-pro.js |
| buyPro | 34339 | 4 | — | 0540-pro.js |
| restorePro | 34343 | 5 | — | 0540-pro.js |
| proChanged | 34349 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34365 | 30 | — | 0550-export.js |
| plainNumber | 34400 | 4 | — | 0550-export.js |
| clearHistImport | 34412 | 4 | histImport | 0550-export.js |
| importHistory | 34416 | 6 | histImport | 0550-export.js |
| csvContext | 34437 | 6 | — | 0550-export.js |
| readContext | 34443 | 13 | — | 0550-export.js |
| mapSnapshot | 34456 | 1 | — | 0550-export.js |
| fitFormOk | 34461 | 1 | — | 0550-export.js |
| histArith | 34467 | 28 | — | 0550-export.js |
| histValueOk | 34495 | 1 | — | 0550-export.js |
| histDec | 34503 | 1 | — | 0550-export.js |
| histKindCell | 34511 | 1 | — | 0550-export.js |
| histValueCell | 34518 | 1 | — | 0550-export.js |
| histSolFits | 34521 | 9 | — | 0550-export.js |
| histValueFits | 34533 | 21 | — | 0550-export.js |
| histToolFromFile | 34558 | 15 | — | 0550-export.js |
| histKeyExpr | 34574 | 1 | — | 0550-export.js |
| histFromComma | 34576 | 7 | — | 0550-export.js |
| histFromFile | 34587 | 6 | — | 0550-export.js |
| histExprFromFile | 34596 | 4 | — | 0550-export.js |
| histMinute | 34602 | 1 | — | 0550-export.js |
| histFileSame | 34615 | 23 | — | 0550-export.js |
| histAnswerKey | 34641 | 6 | — | 0550-export.js |
| histSameLine | 34650 | 2 | — | 0550-export.js |
| renumberRead | 34656 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34671 | 6 | — | 0550-export.js |
| parseHistoryFile | 34678 | 91 | — | 0550-export.js |
| histCsvKey | 34794 | 1 | — | 0550-export.js |
| readHistoryFile | 34803 | 85 | histPinned | 0550-export.js |
| historyFileText | 34892 | 1 | — | 0550-export.js |
| exportHistory | 34895 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34926 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34931 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34939 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34949 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34955 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34964 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34982 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35012 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35035 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35042 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35077 | 7 | — | 0570-back-pause.js |
| resetKeys | 35088 | 5 | — | 0570-back-pause.js |
| resetSheet | 35093 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35118 | 12 | — | 0570-back-pause.js |
| undoReady | 35132 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35136 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35138 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35141 | 7 | — | 0570-back-pause.js |
| resetAll | 35148 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35178 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35184 | 10 | — | 0570-back-pause.js |
| resetUndo | 35194 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35254 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35263 | 4 | — | 0570-back-pause.js |
| plainObj | 35267 | 1 | — | 0570-back-pause.js |
| keptInner | 35269 | 1 | — | 0570-back-pause.js |
| nameOk | 35271 | 1 | — | 0570-back-pause.js |
| textOk | 35272 | 1 | — | 0570-back-pause.js |
| defVarOk | 35273 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35274 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35277 | 2 | — | 0570-back-pause.js |
| backupValue | 35280 | 53 | — | 0570-back-pause.js |
| backupCheck | 35336 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35385 | 4 | — | 0570-back-pause.js |
| utf8Size | 35410 | 10 | — | 0570-back-pause.js |
| megabytes | 35420 | 1 | — | 0570-back-pause.js |
| groupedInt | 35421 | 1 | — | 0570-back-pause.js |
| backupOver | 35423 | 35 | — | 0570-back-pause.js |
| backupData | 35459 | 23 | — | 0570-back-pause.js |
| backupExport | 35482 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35519 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35533 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35551 | 13 | — | 0570-back-pause.js |
| backupArrived | 35565 | 7 | — | 0570-back-pause.js |
| backupSheet | 35573 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35603 | 12 | — | 0570-back-pause.js |
| backupApply | 35615 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35663 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35664 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35697 | 3 | — | 0580-boot.js |
| activeSkin | 35700 | 1 | — | 0580-boot.js |
| skinFace | 35702 | 6 | — | 0580-boot.js |
| openSettingAt | 35709 | 8 | — | 0580-boot.js |
| openThemes | 35718 | 5 | — | 0580-boot.js |
| closeSkinTip | 35728 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35729 | 21 | skinTip | 0580-boot.js |
| tellBars | 35753 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35763 | 7 | — | 0580-boot.js |
| addKeyHint | 35771 | 4 | — | 0580-boot.js |
| syncKeyHints | 35775 | 6 | — | 0580-boot.js |
| fitKeyHints | 35783 | 13 | — | 0580-boot.js |
| applyTheme | 35797 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35828 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35852 | 20 | — | 0580-boot.js |
| chooseLanguage | 35875 | 5 | — | 0580-boot.js |
| langAutoLabel | 35881 | 5 | — | 0580-boot.js |
| langAutoNote | 35886 | 1 | — | 0580-boot.js |
| setLanguage | 35887 | 25 | — | 0580-boot.js |
| boot | 35936 | 28 | — | 0580-boot.js |
| startupMark | 35969 | 8 | — | 0580-boot.js |
| startEngine | 35977 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
