# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,561、ページの関数の一番上の関数 1,594、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22747 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30554 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29583 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24132 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22491 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5144 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27441 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25560 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34056 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16299 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openPlot | 13402 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24777 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21577 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32305 | 193 | tools | 0480-tools-1.js |
| openWhole | 8869 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18893 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20570 | 177 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31292 | 176 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| compute3d | 19659 | 168 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16522 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21369 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29183 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11186 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25869 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32063 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17087 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16044 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15798 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14096 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21043 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11348 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1603 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2594 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27675 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1477 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10621 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1610 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2100 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2335 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26042 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8005 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2559 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26170 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29456 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1607 | 46 | 2 | keepLine, releaseKept |
| histSel | 1585 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1612 | 7 | 2 | liveCell, liveCellOff |
| page | 1894 | 7 | 2 | setPage, settingsChanged |
| sugData | 12259 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36189 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1585 | 4 | 2 | closeNews, showNews |
| memory | 1587 | 4 | 2 | memAdd, memOp |
| fromBand | 1613 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 508 | 3 | 2 | ansAgain, ansBack |
| committing | 5121 | 3 | 2 | commit, commitWork |
| stopping | 5121 | 3 | 2 | commit, commitWork |
| skinTip | 36254 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1585 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1612 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1683 | 2 | 2 | autoFold, foldKeys |
| refitT | 679 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 760 | 1 | 2 | openSettings, saveSettings |
| livePending | 1611 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5121 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11719 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12259 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34876 | 1 | 2 | clearHistImport, importHistory |
| S | 728 | 79 | 1 | openSettings |
| NF | 799 | 45 | 1 | applyNumFmt |
| commaMode | 799 | 35 | 1 | applyNumFmt |
| engineReady | 3153 | 11 | 1 | startEngine |
| ansNos | 1494 | 8 | 1 | setAnsNos |
| PRO | 1044 | 6 | 1 | proChanged |
| keysFolded | 2144 | 6 | 1 | foldKeys |
| dualKeys | 2100 | 5 | 1 | applyDualKeys |
| histTouching | 1626 | 4 | 1 | histTouchEnd |
| rpnKeys | 2053 | 4 | 1 | buildKeypad |
| digitsSeen | 26885 | 4 | 1 | digitsMark |
| histReveal | 1616 | 3 | 1 | revealHistLine |
| pinch | 1743 | 3 | 1 | bindPinch |
| engineName | 34389 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 518 | 2 | 1 | setAnsFromPage |
| liveRes | 1611 | 2 | 1 | showPreview |
| progEl | 2272 | 2 | 1 | progBand |
| previewTimer | 3153 | 2 | 1 | exprChanged |
| busyTimer | 5121 | 2 | 1 | commitWork |
| flashTimer | 5415 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 679 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 524 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 657 | 1 | — | 0040-settings.js |
| clampText | 658 | 1 | — | 0040-settings.js |
| textFactor | 659 | 1 | — | 0040-settings.js |
| textScale | 660 | 1 | — | 0040-settings.js |
| histScale | 661 | 1 | — | 0040-settings.js |
| wrapMode | 669 | 1 | — | 0040-settings.js |
| wrapChars | 670 | 1 | — | 0040-settings.js |
| applyWrap | 671 | 5 | — | 0040-settings.js |
| applyTextSize | 680 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 696 | 5 | refitT | 0040-settings.js |
| setTextFactor | 703 | 8 | — | 0040-settings.js |
| saveSettings | 761 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 781 | 4 | — | 0050-number-format.js |
| localeFormat | 788 | 11 | — | 0050-number-format.js |
| groupLike | 806 | 14 | — | 0050-number-format.js |
| applyNumFmt | 821 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 851 | 13 | — | 0050-number-format.js |
| isDigit | 864 | 1 | — | 0050-number-format.js |
| ungroupDots | 870 | 4 | — | 0050-number-format.js |
| toInternal | 874 | 10 | — | 0050-number-format.js |
| toDisplay | 885 | 8 | — | 0050-number-format.js |
| mathSource | 909 | 13 | — | 0050-number-format.js |
| commaMath | 923 | 17 | — | 0050-number-format.js |
| decSign | 941 | 1 | — | 0050-number-format.js |
| digitSpaces | 953 | 22 | — | 0050-number-format.js |
| groupedRun | 978 | 11 | — | 0050-number-format.js |
| inverseProblem | 992 | 7 | — | 0050-number-format.js |
| formatProblem | 1000 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1045 | 8 | — | 0060-pro.js |
| proOffered | 1053 | 1 | — | 0060-pro.js |
| hasPro | 1054 | 1 | — | 0060-pro.js |
| proGate | 1125 | 6 | — | 0060-pro.js |
| maxPrecision | 1131 | 1 | — | 0060-pro.js |
| try3dLeft | 1141 | 4 | — | 0060-pro.js |
| can3d | 1145 | 1 | — | 0060-pro.js |
| may3d | 1147 | 1 | — | 0060-pro.js |
| open3dOk | 1149 | 6 | — | 0060-pro.js |
| startTry3d | 1155 | 6 | — | 0060-pro.js |
| endTry3d | 1162 | 7 | — | 0060-pro.js |
| showTry3d | 1169 | 1 | — | 0060-pro.js |
| trycadLeft | 1174 | 1 | — | 0060-pro.js |
| trycadMark | 1178 | 1 | — | 0060-pro.js |
| trycadWasOn | 1179 | 1 | — | 0060-pro.js |
| cadOk | 1180 | 12 | — | 0060-pro.js |
| endTrycad | 1192 | 6 | — | 0060-pro.js |
| left3d | 1200 | 6 | — | 0060-pro.js |
| reviewApi | 1230 | 4 | — | 0060-pro.js |
| reviewRec | 1234 | 1 | — | 0060-pro.js |
| installTime | 1242 | 6 | — | 0060-pro.js |
| reviewWhy | 1249 | 22 | — | 0060-pro.js |
| reviewMoment | 1272 | 6 | — | 0060-pro.js |
| askReview | 1278 | 6 | — | 0060-pro.js |
| reviewNote | 1284 | 1 | — | 0060-pro.js |
| noteUse | 1290 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1295 | 9 | — | 0060-pro.js |
| reviewDone | 1305 | 7 | — | 0060-pro.js |
| decimalsOnly | 1319 | 1 | — | 0060-pro.js |
| optsFor | 1320 | 4 | — | 0060-pro.js |
| addNotes | 1327 | 4 | — | 0060-pro.js |
| exactBeside | 1334 | 4 | — | 0060-pro.js |
| plainerForms | 1338 | 16 | — | 0060-pro.js |
| engineOpts | 1354 | 7 | — | 0060-pro.js |
| timeLimit | 1384 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1402 | 14 | — | 0070-history.js |
| histLineCheck | 1442 | 16 | — | 0070-history.js |
| validAnsNo | 1458 | 1 | — | 0070-history.js |
| histNoOf | 1476 | 1 | — | 0070-history.js |
| numberLines | 1479 | 6 | histNo | 0070-history.js |
| ansSkip | 1493 | 1 | — | 0070-history.js |
| setAnsNos | 1502 | 4 | ansNos | 0070-history.js |
| ansOf | 1508 | 13 | — | 0070-history.js |
| ansFollowHistory | 1523 | 12 | — | 0070-history.js |
| ansNowIndex | 1536 | 6 | — | 0070-history.js |
| toAsk | 1557 | 1 | — | 0070-history.js |
| askUses | 1558 | 16 | — | 0070-history.js |
| saveHistoryNow | 1575 | 1 | — | 0070-history.js |
| trimHistory | 1578 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1637 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1643 | 1 | — | 0080-elements-1.js |
| histUser | 1644 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1645 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1671 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1686 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1697 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1719 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1725 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1744 | 1 | — | 0080-elements-1.js |
| pinchApply | 1747 | 9 | — | 0080-elements-1.js |
| freezeLong | 1760 | 9 | — | 0080-elements-1.js |
| thawLong | 1769 | 1 | — | 0080-elements-1.js |
| bindPinch | 1770 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1880 | 1 | — | 0080-elements-1.js |
| makeKey | 1919 | 44 | — | 0080-elements-1.js |
| bindPress | 1966 | 26 | — | 0080-elements-1.js |
| openVarPop | 1995 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2009 | 1 | — | 0080-elements-1.js |
| symPage | 2013 | 23 | — | 0080-elements-1.js |
| symFields | 2037 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2054 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2102 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2125 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2126 | 12 | — | 0080-elements-1.js |
| foldKeys | 2145 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2161 | 35 | — | 0080-elements-1.js |
| setPage | 2196 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2209 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2222 | 9 | — | 0080-elements-1.js |
| progOn | 2242 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2243 | 4 | — | 0080-elements-1.js |
| progType | 2248 | 7 | — | 0080-elements-1.js |
| progInt | 2256 | 5 | — | 0080-elements-1.js |
| progParts | 2261 | 11 | — | 0080-elements-1.js |
| progBand | 2273 | 10 | progEl | 0080-elements-1.js |
| progSave | 2283 | 1 | — | 0080-elements-1.js |
| rpnClean | 2299 | 9 | — | 0080-elements-1.js |
| rpnItem | 2309 | 8 | — | 0080-elements-1.js |
| rpnLine | 2318 | 1 | — | 0080-elements-1.js |
| rpnFill | 2320 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2327 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2334 | 1 | — | 0080-elements-1.js |
| rpnSave | 2336 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2337 | 1 | — | 0080-elements-1.js |
| rpnKey | 2341 | 7 | — | 0080-elements-1.js |
| rpnArg | 2351 | 14 | — | 0080-elements-1.js |
| rpnWork | 2368 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2378 | 1 | — | 0080-elements-1.js |
| rpnTake | 2379 | 15 | — | 0080-elements-1.js |
| rpnOp | 2394 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2419 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2430 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2441 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2447 | 7 | — | 0080-elements-1.js |
| rpnShown | 2458 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2471 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2502 | 6 | — | 0080-elements-1.js |
| progRefresh | 2509 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2514 | 37 | — | 0080-elements-1.js |
| offerUndo | 2560 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2565 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2583 | 8 | — | 0080-elements-1.js |
| tgt | 2595 | 1 | — | 0080-elements-1.js |
| targetChanged | 2596 | 1 | — | 0080-elements-1.js |
| boxSelected | 2598 | 1 | — | 0080-elements-1.js |
| insert | 2599 | 32 | — | 0080-elements-1.js |
| naturalKey | 2636 | 17 | — | 0080-elements-1.js |
| naturalMove | 2655 | 11 | — | 0080-elements-1.js |
| mlOn | 2673 | 1 | — | 0080-elements-1.js |
| mlSetup | 2684 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2713 | 1 | — | 0080-elements-1.js |
| mlFromField | 2716 | 12 | — | 0080-elements-1.js |
| mlChanged | 2729 | 12 | — | 0080-elements-1.js |
| mlWords | 2742 | 5 | — | 0080-elements-1.js |
| mlTeX | 2752 | 15 | — | 0080-elements-1.js |
| mlInsert | 2768 | 11 | — | 0080-elements-1.js |
| mlAction | 2780 | 9 | — | 0080-elements-1.js |
| action | 2789 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2879 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2997 | 14 | — | 0080-elements-1.js |
| autosize | 3011 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3033 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3040 | 15 | — | 0080-elements-1.js |
| revealX | 3055 | 15 | — | 0080-elements-1.js |
| focusExpr | 3070 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3088 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3120 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3136 | 7 | — | 0090-elements-2.js |
| normalizeField | 3143 | 7 | — | 0090-elements-2.js |
| noteField | 3160 | 9 | — | 0090-elements-2.js |
| stepField | 3169 | 13 | — | 0090-elements-2.js |
| syncTyping | 3184 | 1 | — | 0090-elements-2.js |
| exprChanged | 3185 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3206 | 1 | — | 0090-elements-2.js |
| updateMathView | 3210 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3240 | 8 | — | 0090-elements-2.js |
| mathMarks | 3251 | 9 | — | 0090-elements-2.js |
| naturalSource | 3263 | 8 | — | 0090-elements-2.js |
| revealAt | 3271 | 10 | — | 0090-elements-2.js |
| revealIn | 3282 | 5 | — | 0090-elements-2.js |
| inputNotes | 3322 | 93 | — | 0090-elements-2.js |
| withNotes | 3416 | 10 | — | 0090-elements-2.js |
| previewFor | 3428 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3455 | 9 | — | 0090-elements-2.js |
| previewRefs | 3467 | 9 | — | 0090-elements-2.js |
| runPreview | 3476 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3512 | 16 | — | 0090-elements-2.js |
| shownText | 3529 | 6 | — | 0090-elements-2.js |
| displayResult | 3535 | 6 | — | 0090-elements-2.js |
| copyResultText | 3543 | 5 | — | 0090-elements-2.js |
| latexOf | 3551 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3585 | 20 | — | 0090-elements-2.js |
| ungroupText | 3607 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3613 | 4 | — | 0090-elements-2.js |
| resultText | 3617 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3628 | 40 | — | 0090-elements-2.js |
| supText | 3681 | 1 | — | 0090-elements-2.js |
| topApprox | 3683 | 13 | — | 0090-elements-2.js |
| resultLines | 3697 | 7 | — | 0090-elements-2.js |
| hasUnits | 3705 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3711 | 7 | — | 0090-elements-2.js |
| numberNodes | 3721 | 41 | — | 0090-elements-2.js |
| plainInto | 3763 | 14 | — | 0090-elements-2.js |
| groupText | 3783 | 14 | — | 0090-elements-2.js |
| mathWords | 3801 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3865 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3896 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3933 | 7 | — | 0090-elements-2.js |
| showResult | 3940 | 20 | — | 0090-elements-2.js |
| showReply | 3960 | 1 | — | 0090-elements-2.js |
| fitLines | 3963 | 27 | — | 0090-elements-2.js |
| isMathWord | 3993 | 1 | — | 0090-elements-2.js |
| mathResult | 3996 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4137 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4138 | 6 | — | 0090-elements-2.js |
| endsOpen | 4145 | 1 | — | 0090-elements-2.js |
| localMessage | 4146 | 13 | — | 0090-elements-2.js |
| sayable | 4167 | 1 | — | 0090-elements-2.js |
| POLE | 4168 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4169 | 1 | — | 0090-elements-2.js |
| typedCall | 4171 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4182 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4195 | 1 | — | 0100-giac-1.js |
| casKind | 4196 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4215 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4227 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4237 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4247 | 10 | — | 0100-giac-1.js |
| casHint | 4258 | 13 | — | 0100-giac-1.js |
| casLoad | 4274 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4278 | 9 | — | 0100-giac-1.js |
| casFailText | 4289 | 1 | — | 0100-giac-1.js |
| casPlain | 4296 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4297 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4302 | 6 | — | 0100-giac-1.js |
| casSame | 4310 | 5 | — | 0100-giac-1.js |
| casNum | 4331 | 6 | — | 0100-giac-1.js |
| casClose | 4339 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4344 | 1 | — | 0100-giac-1.js |
| listOf | 4345 | 1 | — | 0100-giac-1.js |
| casCheck | 4346 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4454 | 5 | — | 0100-giac-1.js |
| casDefinite | 4464 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4516 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4548 | 23 | — | 0100-giac-1.js |
| topSplit | 4572 | 9 | — | 0100-giac-1.js |
| casAngled | 4587 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4593 | 12 | — | 0100-giac-1.js |
| casTry | 4605 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4740 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4759 | 65 | — | 0100-giac-1.js |
| topArgs | 4825 | 10 | — | 0100-giac-1.js |
| engineForm | 4839 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4840 | 49 | — | 0100-giac-1.js |
| exactAgain | 4900 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4911 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4948 | 15 | — | 0100-giac-1.js |
| quantityName | 4963 | 1 | — | 0100-giac-1.js |
| dimText | 4965 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4977 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4982 | 25 | — | 0100-giac-1.js |
| showPreview | 5015 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5027 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5028 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5029 | 36 | — | 0100-giac-1.js |
| inchHint | 5068 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5079 | 1 | — | 0100-giac-1.js |
| symbolNote | 5082 | 20 | — | 0100-giac-1.js |
| inchNote | 5102 | 11 | — | 0100-giac-1.js |
| cutMessage | 5114 | 6 | — | 0100-giac-1.js |
| commit | 5132 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5144 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5409 | 1 | — | 0100-giac-1.js |
| keptStale | 5410 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5412 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5416 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5423 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5467 | 19 | — | 0100-giac-1.js |
| releaseKept | 5488 | 31 | kept | 0100-giac-1.js |
| keptCut | 5525 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5573 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5597 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5607 | 16 | — | 0100-giac-1.js |
| definitionMade | 5623 | 27 | — | 0100-giac-1.js |
| setInput | 5650 | 8 | — | 0100-giac-1.js |
| hasAns | 5664 | 1 | — | 0110-giac-2.js |
| ansResolved | 5665 | 13 | — | 0110-giac-2.js |
| ansAgain | 5683 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5707 | 7 | — | 0110-giac-2.js |
| announce | 5738 | 7 | — | 0110-giac-2.js |
| formBoxes | 5771 | 1 | — | 0110-giac-2.js |
| cfRow | 5773 | 1 | — | 0110-giac-2.js |
| cfCol | 5774 | 1 | — | 0110-giac-2.js |
| cfOp | 5775 | 1 | — | 0110-giac-2.js |
| cfBig | 5776 | 1 | — | 0110-giac-2.js |
| cfT | 5777 | 1 | — | 0110-giac-2.js |
| cfLbl | 5778 | 1 | — | 0110-giac-2.js |
| textWidth | 5878 | 1 | — | 0110-giac-2.js |
| cfTeX | 5880 | 1 | — | 0110-giac-2.js |
| renderTeX | 5881 | 4 | — | 0110-giac-2.js |
| scanBox | 5889 | 11 | — | 0110-giac-2.js |
| boxText | 5901 | 5 | — | 0110-giac-2.js |
| isName | 5906 | 1 | — | 0110-giac-2.js |
| asUnknown | 5909 | 5 | — | 0110-giac-2.js |
| formUnknown | 5917 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5919 | 9 | — | 0110-giac-2.js |
| formVar | 5929 | 5 | — | 0110-giac-2.js |
| formValue | 5934 | 10 | — | 0110-giac-2.js |
| eqNames | 5945 | 4 | — | 0110-giac-2.js |
| countEq | 5949 | 1 | — | 0110-giac-2.js |
| formProblems | 5951 | 36 | — | 0110-giac-2.js |
| formMissing | 5988 | 9 | — | 0110-giac-2.js |
| openForm | 5998 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6121 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6183 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6207 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6257 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6261 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6296 | 7 | — | 0110-giac-2.js |
| showCellPos | 6303 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6308 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6336 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6346 | 1 | — | 0110-giac-2.js |
| buildEquations | 6347 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6381 | 2 | — | 0110-giac-2.js |
| removeEquation | 6383 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6394 | 6 | — | 0110-giac-2.js |
| eqSide | 6401 | 5 | — | 0110-giac-2.js |
| solveExpr | 6406 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6420 | 4 | — | 0110-giac-2.js |
| closeForm | 6424 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6436 | 4 | — | 0110-giac-2.js |
| focusBox | 6443 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6452 | 11 | — | 0110-giac-2.js |
| formEnter | 6466 | 17 | — | 0110-giac-2.js |
| formChanged | 6483 | 67 | — | 0110-giac-2.js |
| revealResult | 6554 | 14 | — | 0110-giac-2.js |
| formInsert | 6569 | 17 | — | 0110-giac-2.js |
| formCalculate | 6586 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6619 | 8 | — | 0110-giac-2.js |
| formRestore | 6627 | 8 | — | 0110-giac-2.js |
| formRemember | 6636 | 19 | — | 0110-giac-2.js |
| keepDraft | 6658 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6663 | 5 | — | 0110-giac-2.js |
| formStep | 6669 | 14 | — | 0110-giac-2.js |
| formClear | 6683 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6694 | 23 | — | 0110-giac-2.js |
| matrixCells | 6718 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6728 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6741 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6758 | 11 | — | 0110-giac-2.js |
| pasteValue | 6771 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6779 | 10 | — | 0110-giac-2.js |
| pastedValues | 6790 | 12 | — | 0110-giac-2.js |
| pasteText | 6804 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6810 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6877 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6886 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6915 | 27 | — | 0110-giac-2.js |
| parseBlock | 6942 | 17 | — | 0110-giac-2.js |
| formPaste | 6959 | 42 | — | 0110-giac-2.js |
| splitTop | 7003 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7014 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7057 | 8 | — | 0110-giac-2.js |
| hasX | 7071 | 1 | — | 0110-giac-2.js |
| r6 | 7072 | 1 | — | 0110-giac-2.js |
| eqVars | 7073 | 4 | — | 0110-giac-2.js |
| formGraphable | 7077 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7097 | 11 | — | 0110-giac-2.js |
| around | 7108 | 1 | — | 0110-giac-2.js |
| pairText | 7109 | 1 | — | 0110-giac-2.js |
| formGraph | 7110 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7194 | 11 | — | 0120-giac-3.js |
| plotSystem | 7206 | 15 | — | 0120-giac-3.js |
| matrixRows | 7232 | 15 | — | 0120-giac-3.js |
| graphRoute | 7247 | 32 | — | 0120-giac-3.js |
| graphOf | 7279 | 23 | — | 0120-giac-3.js |
| graphLabel | 7303 | 2 | — | 0120-giac-3.js |
| plottable | 7310 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7319 | 1 | — | 0120-giac-3.js |
| beforeClose | 7321 | 4 | — | 0120-giac-3.js |
| selectBox | 7327 | 17 | — | 0120-giac-3.js |
| firstPart | 7346 | 5 | — | 0120-giac-3.js |
| referenceParts | 7364 | 1 | — | 0120-giac-3.js |
| referenceText | 7365 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7366 | 1 | — | 0120-giac-3.js |
| lineRefs | 7368 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7369 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7391 | 16 | — | 0120-giac-3.js |
| rowValue | 7437 | 7 | — | 0120-giac-3.js |
| insertText | 7447 | 7 | — | 0120-giac-3.js |
| wrapValue | 7454 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7468 | 7 | — | 0120-giac-3.js |
| roundHowText | 7476 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7482 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7507 | 4 | — | 0120-giac-3.js |
| halfUlp | 7512 | 5 | — | 0120-giac-3.js |
| keptValue | 7524 | 7 | — | 0120-giac-3.js |
| applyUnc | 7533 | 10 | — | 0120-giac-3.js |
| settlePM | 7547 | 1 | — | 0120-giac-3.js |
| settleUnc | 7552 | 21 | — | 0120-giac-3.js |
| pmRight | 7591 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7592 | 1 | — | 0120-giac-3.js |
| lossKind | 7593 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7608 | 1 | — | 0120-giac-3.js |
| lossFound | 7611 | 17 | — | 0120-giac-3.js |
| settleLoss | 7630 | 31 | — | 0120-giac-3.js |
| lossPreview | 7663 | 6 | — | 0120-giac-3.js |
| decParts | 7671 | 6 | — | 0120-giac-3.js |
| sigDigits | 7678 | 1 | — | 0120-giac-3.js |
| roundSig | 7680 | 12 | — | 0120-giac-3.js |
| decAgree | 7693 | 7 | — | 0120-giac-3.js |
| curPrecision | 7701 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7705 | 1 | — | 0120-giac-3.js |
| ansBack | 7721 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7739 | 1 | — | 0120-giac-3.js |
| bigGet | 7745 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7748 | 1 | — | 0120-giac-3.js |
| bigTried | 7749 | 1 | — | 0120-giac-3.js |
| hpGet | 7750 | 1 | — | 0120-giac-3.js |
| selUnc | 7754 | 5 | — | 0120-giac-3.js |
| lineUsable | 7760 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7762 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7766 | 5 | — | 0120-giac-3.js |
| refApprox | 7772 | 12 | — | 0120-giac-3.js |
| refineRefs | 7788 | 31 | — | 0120-giac-3.js |
| askExact | 7825 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7832 | 10 | — | 0120-giac-3.js |
| knowSure | 7844 | 17 | — | 0120-giac-3.js |
| sureRefs | 7862 | 1 | — | 0120-giac-3.js |
| lineAgain | 7868 | 1 | — | 0120-giac-3.js |
| bigExact | 7869 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7911 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7923 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7929 | 4 | — | 0120-giac-3.js |
| insertResult | 7934 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7972 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7981 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7983 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7989 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7990 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7998 | 1 | — | 0120-giac-3.js |
| renderHistory | 8006 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8045 | 4 | — | 0120-giac-3.js |
| drawOlder | 8049 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8064 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8068 | 12 | — | 0120-giac-3.js |
| historyItem | 8081 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8144 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8170 | 16 | — | 0120-giac-3.js |
| oneItems | 8192 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8193 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8194 | 11 | — | 0120-giac-3.js |
| oneLines | 8205 | 14 | — | 0120-giac-3.js |
| edgeFade | 8221 | 6 | — | 0120-giac-3.js |
| fadeSel | 8231 | 1 | — | 0120-giac-3.js |
| fadesIn | 8232 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8245 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8254 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8280 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8331 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8332 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8340 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8374 | 92 | — | 0120-giac-3.js |
| functionOfX | 8469 | 8 | — | 0120-giac-3.js |
| outerParens | 8478 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8497 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8556 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8566 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8576 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8589 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8593 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8605 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8618 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8621 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8641 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8647 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8648 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8655 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8684 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8685 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8689 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8709 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8822 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8869 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9058 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9123 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9155 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9176 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10288 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10300 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10323 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10326 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10330 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10352 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10364 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10375 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10437 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10476 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10605 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10647 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10654 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10655 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10668 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10669 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10670 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10676 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10702 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10710 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10776 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10818 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10827 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10836 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10845 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10855 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10869 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10885 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10890 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10902 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10903 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10905 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10908 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10915 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10927 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10928 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10930 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10939 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10942 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10953 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10954 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10971 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10987 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11002 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11016 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11017 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11019 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11066 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11084 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11092 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11113 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11114 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11125 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11138 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11172 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11186 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11340 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11349 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11367 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11376 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11397 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11403 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11424 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11430 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11440 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11455 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11487 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11492 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11531 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11560 | 17 | — | 0150-a-line-of-the.js |
| panel | 11579 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11624 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11691 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11699 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11720 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11725 | 14 | — | 0160-examples.js |
| runStarter | 11739 | 6 | nextOpts | 0160-examples.js |
| useExample | 11889 | 5 | — | 0160-examples.js |
| openExamples | 11894 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11928 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11963 | 7 | — | 0170-catalogs.js |
| catName | 12007 | 1 | — | 0170-catalogs.js |
| openCatalog | 12126 | 73 | — | 0170-catalogs.js |
| catalogRow | 12199 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12232 | 11 | — | 0170-catalogs.js |
| useItem | 12243 | 5 | — | 0170-catalogs.js |
| unitText | 12285 | 5 | — | 0170-catalogs.js |
| loadSugData | 12290 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12297 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12325 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12341 | 15 | — | 0170-catalogs.js |
| unitsIn | 12358 | 14 | — | 0170-catalogs.js |
| unitNote | 12372 | 1 | — | 0170-catalogs.js |
| conversionChips | 12374 | 13 | — | 0170-catalogs.js |
| nameChips | 12389 | 40 | — | 0170-catalogs.js |
| unitCategory | 12430 | 4 | — | 0170-catalogs.js |
| showSuggest | 12434 | 11 | — | 0170-catalogs.js |
| applySuggest | 12446 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12467 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12509 | 62 | — | 0170-catalogs.js |
| argContext | 12576 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12594 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12630 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12658 | 1 | — | 0180-plot.js |
| topParts | 12660 | 12 | — | 0180-plot.js |
| topEquals | 12673 | 9 | — | 0180-plot.js |
| lineItems | 12685 | 28 | — | 0180-plot.js |
| equal2dKey | 12717 | 1 | — | 0180-plot.js |
| equal2dFor | 12718 | 9 | — | 0180-plot.js |
| plotItems | 12727 | 7 | — | 0180-plot.js |
| itemDefines | 12737 | 1 | — | 0180-plot.js |
| boxKind | 12751 | 1 | — | 0180-plot.js |
| tRange | 12753 | 1 | — | 0180-plot.js |
| sampleCurve | 12755 | 27 | — | 0180-plot.js |
| marchCells | 12784 | 48 | — | 0180-plot.js |
| gridAxis | 12832 | 1 | — | 0180-plot.js |
| computeImplicit | 12834 | 50 | — | 0180-plot.js |
| implicitWindow | 12885 | 8 | — | 0180-plot.js |
| shownExpr | 12896 | 1 | — | 0180-plot.js |
| setItems | 12897 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12938 | 1 | — | 0190-sliders.js |
| sliderLetters | 12940 | 13 | — | 0190-sliders.js |
| withSliders | 12954 | 4 | — | 0190-sliders.js |
| sliderOf | 12961 | 9 | — | 0190-sliders.js |
| sliderSet | 12970 | 5 | — | 0190-sliders.js |
| sliderValues | 12975 | 5 | — | 0190-sliders.js |
| sliderShown | 12980 | 1 | — | 0190-sliders.js |
| sliderBox | 12983 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13109 | 22 | — | 0190-sliders.js |
| sliderGif | 13133 | 39 | — | 0190-sliders.js |
| frameWithBand | 13173 | 12 | — | 0190-sliders.js |
| closedCurve | 13187 | 6 | — | 0190-sliders.js |
| selfCrossings | 13199 | 35 | — | 0190-sliders.js |
| crossesItself | 13234 | 38 | — | 0190-sliders.js |
| overlapShare | 13275 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13311 | 1 | — | 0190-sliders.js |
| curveValue | 13312 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13328 | 23 | — | 0190-sliders.js |
| computeCurves | 13351 | 12 | — | 0190-sliders.js |
| curvesBox | 13364 | 8 | — | 0190-sliders.js |
| drawCurves | 13372 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13392 | 10 | — | 0190-sliders.js |
| openPlot | 13402 | 200 | — | 0190-sliders.js |
| openPlotWith | 13610 | 30 | — | 0190-sliders.js |
| askEngine | 13646 | 4 | — | 0190-sliders.js |
| numValue | 13654 | 4 | — | 0190-sliders.js |
| exactText | 13659 | 4 | — | 0190-sliders.js |
| withoutC | 13665 | 8 | — | 0190-sliders.js |
| applyPending | 13674 | 45 | — | 0190-sliders.js |
| compute | 13719 | 96 | — | 0190-sliders.js |
| autoView | 13815 | 50 | — | 0190-sliders.js |
| ctlRoom | 13866 | 4 | — | 0190-sliders.js |
| withoutRoom | 13871 | 5 | — | 0190-sliders.js |
| gifRoom | 13877 | 5 | — | 0190-sliders.js |
| niceStep | 13882 | 6 | — | 0190-sliders.js |
| engineNum | 13889 | 3 | — | 0190-sliders.js |
| fmt | 13893 | 7 | — | 0190-sliders.js |
| gridValues | 13902 | 8 | — | 0190-sliders.js |
| viewOk | 13911 | 4 | — | 0190-sliders.js |
| draw | 13915 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14026 | 27 | — | 0190-sliders.js |
| shortValue | 14055 | 10 | — | 0190-sliders.js |
| zoom | 14065 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14096 | 134 | — | 0190-sliders.js |
| showPoint | 14230 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14256 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14304 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14305 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14310 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14326 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14330 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14331 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14346 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14375 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14385 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14406 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14469 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14480 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14491 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14502 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14527 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14542 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14563 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14577 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14596 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14614 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14616 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14629 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14656 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14658 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14663 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14686 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14705 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14728 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14734 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14742 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14761 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14792 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14804 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14817 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14819 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14824 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14830 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14831 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14833 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14841 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14859 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14886 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14954 | 56 | — | 0230-area.js |
| syncAreaBox | 15011 | 8 | — | 0230-area.js |
| setAreaOpen | 15021 | 11 | — | 0230-area.js |
| revToggled | 15034 | 11 | — | 0230-area.js |
| revFailed | 15053 | 6 | — | 0230-area.js |
| revLit | 15059 | 1 | — | 0230-area.js |
| revTo3d | 15060 | 25 | — | 0230-area.js |
| revHint | 15087 | 13 | — | 0230-area.js |
| revReady | 15102 | 7 | — | 0230-area.js |
| buildShapes | 15113 | 27 | — | 0230-area.js |
| buildShapes2d | 15140 | 1 | — | 0230-area.js |
| drawShape2d | 15143 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15154 | 19 | — | 0230-area.js |
| areaG | 15173 | 1 | — | 0230-area.js |
| areaTyped | 15177 | 1 | — | 0230-area.js |
| areaPairChanged | 15178 | 67 | — | 0230-area.js |
| areaEdgeMoved | 15248 | 16 | — | 0230-area.js |
| findCrossings | 15268 | 34 | — | 0230-area.js |
| crossingsOver | 15305 | 12 | — | 0230-area.js |
| niceNumber | 15319 | 14 | — | 0230-area.js |
| short | 15333 | 1 | — | 0230-area.js |
| numberPart | 15335 | 4 | — | 0230-area.js |
| splitRoots | 15340 | 8 | — | 0230-area.js |
| computeArea | 15351 | 10 | — | 0230-area.js |
| areaKey | 15362 | 4 | — | 0230-area.js |
| showAreaMode | 15366 | 7 | — | 0230-area.js |
| setAreaMode | 15373 | 11 | — | 0230-area.js |
| revealArea | 15385 | 9 | — | 0230-area.js |
| computeAreaOnly | 15395 | 75 | — | 0230-area.js |
| seriesY | 15472 | 11 | — | 0230-area.js |
| drawArea | 15483 | 88 | — | 0230-area.js |
| fmtK | 15572 | 5 | — | 0230-area.js |
| revState | 15578 | 4 | — | 0230-area.js |
| revUndoable | 15582 | 12 | — | 0230-area.js |
| revRestore | 15594 | 7 | — | 0230-area.js |
| revOpen | 15602 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15621 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15622 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15624 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15629 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15641 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15644 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15658 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15692 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15699 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15707 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15727 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15737 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15741 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15796 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15798 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15936 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15963 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16044 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16188 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16220 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16233 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16249 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16250 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16252 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16264 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16277 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16284 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16288 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16299 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16505 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16522 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16688 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16706 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16709 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16733 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16753 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16760 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16785 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16798 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16864 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16978 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17013 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17026 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17056 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17078 | 1 | — | 0260-volume.js |
| shapeTo3d | 17080 | 7 | — | 0260-volume.js |
| buildVolume3d | 17087 | 143 | — | 0260-volume.js |
| volumeAuto | 17232 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17244 | 6 | — | 0260-volume.js |
| drawSphere | 17252 | 25 | — | 0260-volume.js |
| clearVolume | 17278 | 8 | — | 0260-volume.js |
| setVolumeShade | 17288 | 15 | — | 0260-volume.js |
| solidNow | 17311 | 7 | — | 0260-volume.js |
| showSolidValues | 17318 | 17 | — | 0260-volume.js |
| solidRefresh | 17336 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17341 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17348 | 30 | — | 0260-volume.js |
| volumeSetup | 17379 | 10 | — | 0260-volume.js |
| realRegion | 17399 | 10 | — | 0260-volume.js |
| findRealRegion | 17409 | 58 | — | 0260-volume.js |
| signChanges | 17468 | 9 | — | 0260-volume.js |
| polar | 17477 | 1 | — | 0260-volume.js |
| regionExpr | 17480 | 6 | — | 0260-volume.js |
| regionNumeric | 17488 | 10 | — | 0260-volume.js |
| regionDigits | 17499 | 1 | — | 0260-volume.js |
| regionExact | 17505 | 1 | — | 0260-volume.js |
| regionIntegral | 17508 | 9 | — | 0260-volume.js |
| aboutValue | 17518 | 1 | — | 0260-volume.js |
| computeVolume | 17521 | 32 | — | 0260-volume.js |
| encOffer | 17556 | 9 | — | 0260-volume.js |
| computeSurface | 17567 | 64 | — | 0260-volume.js |
| encD | 17654 | 1 | — | 0260-volume.js |
| encGrid | 17656 | 5 | — | 0260-volume.js |
| encParts | 17662 | 22 | — | 0260-volume.js |
| encEdge | 17686 | 14 | — | 0260-volume.js |
| nearSimples | 17701 | 12 | — | 0260-volume.js |
| nearSimple | 17713 | 1 | — | 0260-volume.js |
| shiftSq | 17715 | 1 | — | 0260-volume.js |
| encValues | 17717 | 1 | — | 0260-volume.js |
| encRound | 17719 | 39 | — | 0260-volume.js |
| encRect | 17760 | 33 | — | 0260-volume.js |
| encSum | 17795 | 28 | — | 0260-volume.js |
| encNumeric | 17825 | 6 | — | 0260-volume.js |
| encText | 17832 | 12 | — | 0260-volume.js |
| encExpr | 17846 | 13 | — | 0260-volume.js |
| encIntegral | 17861 | 20 | — | 0260-volume.js |
| encRegion | 17884 | 34 | — | 0260-volume.js |
| computeEnclosed | 17919 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18009 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18010 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18023 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18035 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18056 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18058 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18157 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18229 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18246 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18246 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18248 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18255 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18270 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18278 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18284 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18318 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18328 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18340 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18424 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18430 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18439 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18512 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18514 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18523 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18548 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18579 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18645 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18665 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18678 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18689 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18690 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18696 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18746 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18747 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18753 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18777 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18786 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18817 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18824 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18827 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18834 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18852 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18856 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18880 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18887 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18892 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18893 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19077 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19090 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19140 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19148 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19164 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19198 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19216 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19217 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19224 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19230 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19242 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19247 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19262 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19281 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19302 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19352 | 10 | — | 0290-3d-plot-1.js |
| labText | 19363 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19366 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19367 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19378 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19393 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19398 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19417 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19432 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19461 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19463 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19465 | 1 | — | 0290-3d-plot-1.js |
| digits | 19467 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19477 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19481 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19488 | 29 | — | 0290-3d-plot-1.js |
| digText | 19518 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19527 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19529 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19531 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19535 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19547 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19627 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19636 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19652 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19659 | 168 | — | 0290-3d-plot-1.js |
| legend3d | 19830 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19857 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19886 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19907 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19919 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19932 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19945 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20005 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20008 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20037 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20115 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20146 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20188 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20234 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20241 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20247 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20256 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20261 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20267 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20268 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20269 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20273 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20274 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20275 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20283 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20335 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20359 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20416 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20446 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20477 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20501 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20508 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20563 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20570 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20781 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20800 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20843 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20846 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20847 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20849 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20853 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20859 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20974 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21023 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21043 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21178 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21191 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21248 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21369 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21534 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21577 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21777 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21798 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21800 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21811 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21830 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21861 | 1 | — | 0310-3d-plot-3.js |
| pp | 21863 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21866 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21873 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21883 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21890 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21928 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21968 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21976 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21983 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22013 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22015 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22022 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22039 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22053 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22128 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22243 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22313 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22342 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22395 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22420 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22479 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22491 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22743 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22747 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23530 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23543 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23564 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23595 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23818 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23834 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23840 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23852 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23898 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23932 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23955 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23979 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24000 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24015 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24035 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24060 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24070 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24093 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24106 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24132 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24662 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24668 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24670 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24689 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24747 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24751 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24757 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24765 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24777 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24980 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24983 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24986 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24987 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24988 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25014 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25021 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25033 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25042 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25062 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25085 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25091 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25095 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25114 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25152 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25196 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25230 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25232 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25233 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25239 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25241 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25253 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25266 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25278 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25289 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25308 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25321 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25343 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25350 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25362 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25367 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25412 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25440 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25455 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25492 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25560 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25773 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25798 | 14 | — | 0380-user-definitions.js |
| noteNames | 25813 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25829 | 26 | — | 0380-user-definitions.js |
| renameDef | 25859 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25868 | 1 | — | 0380-user-definitions.js |
| openDefs | 25869 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26016 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26024 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26043 | 9 | — | 0390-exchange-rates.js |
| openRates | 26052 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26086 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26096 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26097 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26106 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26117 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26127 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26171 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26192 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26204 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26217 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26230 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26231 | 28 | — | 0400-history-search-selection.js |
| selKey | 26264 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26265 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26289 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26314 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26322 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26350 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26358 | 12 | — | 0400-history-search-selection.js |
| selMore | 26370 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26443 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26448 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26460 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26461 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26477 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26486 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26511 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26536 | 12 | — | 0410-memory-keys.js |
| showMemory | 26548 | 6 | — | 0410-memory-keys.js |
| memOp | 26560 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26577 | 3 | — | 0410-memory-keys.js |
| memAdd | 26580 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26630 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26647 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26657 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26663 | 5 | — | 0420-what-is-new.js |
| closeNews | 26670 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26671 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26716 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26739 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26740 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26743 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26754 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26756 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26785 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26795 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26800 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26809 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26859 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26861 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26877 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26886 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26895 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26913 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26935 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26953 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26962 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26979 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26982 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26988 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26997 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27007 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27018 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27042 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27063 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27064 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27078 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27084 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27090 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27105 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27209 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27216 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27244 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27250 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27259 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27266 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27275 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27280 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27285 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27286 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27287 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27296 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27301 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27312 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27319 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27343 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27346 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27363 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27394 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27401 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27404 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27407 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27411 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27422 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27441 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27660 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27678 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27680 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27688 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27691 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27700 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27707 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27714 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27742 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27743 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27747 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27759 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27773 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27835 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27868 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27957 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27970 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28003 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28066 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28068 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28104 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28111 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28113 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28114 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28116 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28117 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28119 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28121 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28122 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28125 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28129 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28131 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28132 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28133 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28135 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28137 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28150 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28156 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28159 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28160 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28164 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28225 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28235 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28245 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28348 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28423 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28473 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28546 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28586 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28591 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28597 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28655 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28662 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28664 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28686 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28688 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28691 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28692 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28738 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28753 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28757 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28763 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28769 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28815 | 1 | — | 0450-conversion.js |
| fuelFrom | 28816 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28819 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28838 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28840 | 5 | — | 0460-statistics-1.js |
| statNum | 28846 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28861 | 5 | — | 0460-statistics-1.js |
| statVal | 28870 | 4 | — | 0460-statistics-1.js |
| statPlain | 28882 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28893 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28905 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28917 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28930 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28937 | 4 | — | 0460-statistics-1.js |
| statMedian | 28947 | 1 | — | 0460-statistics-1.js |
| statSum | 28951 | 5 | — | 0460-statistics-1.js |
| statOne | 28957 | 17 | — | 0460-statistics-1.js |
| allSame | 28977 | 1 | — | 0460-statistics-1.js |
| statLine | 28980 | 17 | — | 0460-statistics-1.js |
| statR2 | 28999 | 10 | — | 0460-statistics-1.js |
| statModels | 29010 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29129 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29139 | 14 | — | 0460-statistics-1.js |
| slipKey | 29181 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29183 | 155 | — | 0460-statistics-1.js |
| importDecode | 29353 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29370 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29391 | 7 | — | 0460-statistics-1.js |
| importParse | 29399 | 33 | — | 0460-statistics-1.js |
| importFailText | 29432 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29443 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29458 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29533 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29557 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29563 | 2 | — | 0460-statistics-1.js |
| noteWord | 29567 | 1 | — | 0460-statistics-1.js |
| noteUses | 29569 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29583 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30259 | 9 | — | 0460-statistics-1.js |
| DISTS | 30269 | 7 | — | 0460-statistics-1.js |
| distCheck | 30278 | 7 | — | 0460-statistics-1.js |
| distPdf | 30286 | 14 | — | 0460-statistics-1.js |
| distMoments | 30321 | 7 | — | 0470-statistics-2.js |
| distRange | 30328 | 8 | — | 0470-statistics-2.js |
| distExpr | 30342 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30359 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30402 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30430 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30446 | 8 | — | 0470-statistics-2.js |
| tickNum | 30454 | 1 | — | 0470-statistics-2.js |
| binStep | 30458 | 10 | — | 0470-statistics-2.js |
| statPoly | 30469 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30490 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30492 | 1 | — | 0470-statistics-2.js |
| statsNow | 30498 | 1 | — | 0470-statistics-2.js |
| statsWith | 30505 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30517 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30540 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30554 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31292 | 176 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31674 | 1 | — | 0480-tools-1.js |
| toolMatches | 31675 | 6 | — | 0480-tools-1.js |
| toolTexts | 31686 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31699 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31708 | 4 | — | 0480-tools-1.js |
| toolMoment | 31717 | 1 | — | 0480-tools-1.js |
| toolCopy | 31718 | 1 | — | 0480-tools-1.js |
| toolKeep | 31719 | 1 | — | 0480-tools-1.js |
| toolMemo | 31721 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31722 | 1 | — | 0480-tools-1.js |
| itApi | 31723 | 8 | — | 0480-tools-1.js |
| loadCAD | 31732 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31738 | 4 | — | 0480-tools-1.js |
| cadApi | 31742 | 12 | — | 0480-tools-1.js |
| openCAD | 31754 | 4 | — | 0480-tools-1.js |
| pickCad | 31760 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31785 | 8 | — | 0480-tools-1.js |
| cadArrived | 31793 | 26 | — | 0480-tools-1.js |
| loadAR | 31820 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31823 | 4 | — | 0480-tools-1.js |
| arApi | 31829 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31836 | 3 | — | 0480-tools-1.js |
| loadTech | 31842 | 4 | — | 0480-tools-1.js |
| jsonOf | 31846 | 1 | — | 0480-tools-1.js |
| techApi | 31847 | 23 | — | 0480-tools-1.js |
| openTech | 31870 | 3 | — | 0480-tools-1.js |
| addToolLine | 31875 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31889 | 1 | — | 0480-tools-1.js |
| itKindOf | 31894 | 15 | — | 0480-tools-1.js |
| itWork | 31909 | 4 | — | 0480-tools-1.js |
| itPreview | 31914 | 8 | — | 0480-tools-1.js |
| itCommit | 31923 | 8 | — | 0480-tools-1.js |
| updateItBand | 31934 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31950 | 3 | — | 0480-tools-1.js |
| useTool | 31953 | 11 | — | 0480-tools-1.js |
| toolRow | 31964 | 5 | — | 0480-tools-1.js |
| openTools | 31969 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32035 | 2 | — | 0480-tools-1.js |
| PV | 32038 | 23 | — | 0480-tools-1.js |
| PHYS | 32063 | 144 | — | 0480-tools-1.js |
| sigDigits | 32208 | 8 | — | 0480-tools-1.js |
| sigRound | 32218 | 13 | — | 0480-tools-1.js |
| unitShow | 32232 | 1 | — | 0480-tools-1.js |
| supNum | 32233 | 1 | — | 0480-tools-1.js |
| unitDim | 32236 | 8 | — | 0480-tools-1.js |
| physValue | 32246 | 11 | — | 0480-tools-1.js |
| physParse | 32258 | 6 | — | 0480-tools-1.js |
| physSolve | 32265 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32305 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32506 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32507 | 1 | — | 0480-tools-1.js |
| prRng | 32510 | 5 | — | 0480-tools-1.js |
| prGcd | 32515 | 1 | — | 0480-tools-1.js |
| prQ | 32516 | 1 | — | 0480-tools-1.js |
| prQtext | 32517 | 1 | — | 0480-tools-1.js |
| prPoly | 32520 | 9 | — | 0480-tools-1.js |
| prMake | 32530 | 75 | — | 0480-tools-1.js |
| prSteps | 32606 | 1 | — | 0480-tools-1.js |
| prAsk | 32607 | 6 | — | 0480-tools-1.js |
| prAnswer | 32614 | 8 | — | 0480-tools-1.js |
| prParts | 32623 | 7 | — | 0480-tools-1.js |
| prJudge | 32631 | 23 | — | 0480-tools-1.js |
| prHint | 32655 | 11 | — | 0480-tools-1.js |
| prRedo | 32666 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32667 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32668 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32672 | 2 | — | 0480-tools-1.js |
| prIsIT | 32674 | 1 | — | 0480-tools-1.js |
| prSub | 32675 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32676 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32677 | 76 | — | 0480-tools-1.js |
| prAskIT | 32753 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32779 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32791 | 18 | — | 0480-tools-1.js |
| prHintIT | 32810 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32838 | 32 | — | 0480-tools-1.js |
| itGoName | 32986 | 6 | — | 0490-tools-2.js |
| itGo | 32992 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32997 | 23 | — | 0490-tools-2.js |
| openITIndex | 33020 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33034 | 13 | — | 0490-tools-2.js |
| prPrint | 33047 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33057 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33167 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33251 | 1 | — | 0490-tools-2.js |
| cardOf | 33260 | 1 | — | 0490-tools-2.js |
| levelName | 33261 | 1 | — | 0490-tools-2.js |
| openLearn | 33262 | 30 | — | 0490-tools-2.js |
| cardGraph | 33293 | 34 | — | 0490-tools-2.js |
| cardExample | 33331 | 18 | — | 0490-tools-2.js |
| cardSection | 33349 | 1 | — | 0490-tools-2.js |
| symLearned | 33366 | 1 | — | 0490-tools-2.js |
| symDictInto | 33367 | 26 | — | 0490-tools-2.js |
| symExample | 33397 | 7 | — | 0490-tools-2.js |
| symSlider | 33405 | 25 | — | 0490-tools-2.js |
| openSymCard | 33431 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33458 | 33 | — | 0490-tools-2.js |
| openCard | 33492 | 34 | — | 0490-tools-2.js |
| autoArgs | 33527 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33537 | 27 | — | 0490-tools-2.js |
| keyWhere | 33568 | 8 | — | 0490-tools-2.js |
| howShown | 33576 | 1 | — | 0490-tools-2.js |
| howGo | 33577 | 1 | — | 0490-tools-2.js |
| howRow | 33578 | 9 | — | 0490-tools-2.js |
| cardForLine | 33588 | 24 | — | 0490-tools-2.js |
| cardKeys | 33613 | 1 | — | 0490-tools-2.js |
| cardHow | 33618 | 7 | — | 0490-tools-2.js |
| lsE | 33626 | 1 | — | 0490-tools-2.js |
| lsS | 33627 | 1 | — | 0490-tools-2.js |
| lessonFill | 33638 | 10 | — | 0490-tools-2.js |
| prHow | 33649 | 1 | — | 0490-tools-2.js |
| unitSheet | 33652 | 10 | — | 0490-tools-2.js |
| newestLine | 33665 | 1 | — | 0490-tools-2.js |
| openToolId | 33666 | 1 | — | 0490-tools-2.js |
| open3dTry | 33667 | 7 | — | 0490-tools-2.js |
| needLine | 33674 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33675 | 36 | — | 0490-tools-2.js |
| openAppCard | 33711 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33730 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33735 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33743 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33755 | 8 | — | 0500-lists.js |
| openLists | 33763 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33773 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33839 | 2 | — | 0510-result-actions.js |
| copyActs | 33841 | 1 | — | 0510-result-actions.js |
| valueSheet | 33842 | 6 | — | 0510-result-actions.js |
| resultSheet | 33856 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33869 | 7 | — | 0510-result-actions.js |
| keepResult | 33883 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34056 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34261 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34298 | 10 | — | 0520-settings.js |
| fitBar | 34314 | 8 | — | 0520-settings.js |
| fitEntry | 34332 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34348 | 10 | — | 0520-settings.js |
| precisionSheet | 34359 | 14 | — | 0520-settings.js |
| cycle | 34373 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34399 | 5 | — | 0530-about.js |
| shareApp | 34405 | 6 | — | 0530-about.js |
| sendFeedback | 34413 | 9 | — | 0530-about.js |
| openAbout | 34422 | 51 | — | 0530-about.js |
| loadLicenses | 34474 | 10 | — | 0530-about.js |
| openLicenses | 34484 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34514 | 1 | — | 0540-pro.js |
| proPrompt | 34520 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34557 | 5 | — | 0540-pro.js |
| openTerms | 34565 | 1 | — | 0540-pro.js |
| cautionLine | 34571 | 4 | — | 0540-pro.js |
| joinSentences | 34576 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34581 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34593 | 1 | — | 0540-pro.js |
| PRO_LINE | 34595 | 24 | — | 0540-pro.js |
| PRO_INFO | 34620 | 32 | — | 0540-pro.js |
| proFeatures | 34656 | 7 | — | 0540-pro.js |
| proIco | 34686 | 6 | — | 0540-pro.js |
| freeFeatures | 34693 | 6 | — | 0540-pro.js |
| openPro | 34699 | 7 | — | 0540-pro.js |
| proStrip | 34710 | 18 | — | 0540-pro.js |
| fillPro | 34728 | 78 | — | 0540-pro.js |
| buyPro | 34806 | 4 | — | 0540-pro.js |
| restorePro | 34810 | 5 | — | 0540-pro.js |
| proChanged | 34816 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34832 | 30 | — | 0550-export.js |
| plainNumber | 34867 | 4 | — | 0550-export.js |
| clearHistImport | 34879 | 4 | histImport | 0550-export.js |
| importHistory | 34883 | 6 | histImport | 0550-export.js |
| csvContext | 34904 | 6 | — | 0550-export.js |
| readContext | 34910 | 13 | — | 0550-export.js |
| mapSnapshot | 34923 | 1 | — | 0550-export.js |
| fitFormOk | 34928 | 1 | — | 0550-export.js |
| histArith | 34934 | 28 | — | 0550-export.js |
| histValueOk | 34962 | 1 | — | 0550-export.js |
| histDec | 34970 | 1 | — | 0550-export.js |
| histKindCell | 34978 | 1 | — | 0550-export.js |
| histValueCell | 34985 | 1 | — | 0550-export.js |
| histSolFits | 34988 | 9 | — | 0550-export.js |
| histValueFits | 35000 | 21 | — | 0550-export.js |
| histToolFromFile | 35025 | 15 | — | 0550-export.js |
| histKeyExpr | 35041 | 1 | — | 0550-export.js |
| histFromComma | 35043 | 7 | — | 0550-export.js |
| histFromFile | 35054 | 6 | — | 0550-export.js |
| histExprFromFile | 35063 | 4 | — | 0550-export.js |
| histMinute | 35069 | 1 | — | 0550-export.js |
| histFileSame | 35082 | 23 | — | 0550-export.js |
| histAnswerKey | 35108 | 6 | — | 0550-export.js |
| histSameLine | 35117 | 2 | — | 0550-export.js |
| renumberRead | 35123 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35138 | 6 | — | 0550-export.js |
| parseHistoryFile | 35145 | 91 | — | 0550-export.js |
| histCsvKey | 35261 | 1 | — | 0550-export.js |
| readHistoryFile | 35270 | 85 | histPinned | 0550-export.js |
| historyFileText | 35359 | 1 | — | 0550-export.js |
| exportHistory | 35362 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35393 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35398 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35406 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35416 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35422 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35431 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35449 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35479 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35502 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35509 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35544 | 7 | — | 0570-back-pause.js |
| resetKeys | 35555 | 5 | — | 0570-back-pause.js |
| resetSheet | 35560 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35585 | 12 | — | 0570-back-pause.js |
| undoReady | 35599 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35603 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35605 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35608 | 7 | — | 0570-back-pause.js |
| resetAll | 35615 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35645 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35654 | 23 | — | 0570-back-pause.js |
| defsOf | 35677 | 1 | — | 0570-back-pause.js |
| namesGone | 35679 | 10 | — | 0570-back-pause.js |
| putBackLater | 35692 | 7 | — | 0570-back-pause.js |
| lostSheet | 35701 | 10 | — | 0570-back-pause.js |
| resetUndo | 35711 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35772 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35781 | 4 | — | 0570-back-pause.js |
| plainObj | 35785 | 1 | — | 0570-back-pause.js |
| keptInner | 35787 | 1 | — | 0570-back-pause.js |
| nameOk | 35789 | 1 | — | 0570-back-pause.js |
| textOk | 35790 | 1 | — | 0570-back-pause.js |
| defVarOk | 35791 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35792 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35795 | 2 | — | 0570-back-pause.js |
| backupValue | 35798 | 56 | — | 0570-back-pause.js |
| backupCheck | 35857 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35906 | 4 | — | 0570-back-pause.js |
| utf8Size | 35931 | 10 | — | 0570-back-pause.js |
| megabytes | 35941 | 1 | — | 0570-back-pause.js |
| groupedInt | 35942 | 1 | — | 0570-back-pause.js |
| backupOver | 35944 | 35 | — | 0570-back-pause.js |
| backupData | 35980 | 24 | — | 0570-back-pause.js |
| backupExport | 36004 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36041 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36055 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36073 | 13 | — | 0570-back-pause.js |
| backupArrived | 36087 | 7 | — | 0570-back-pause.js |
| backupSheet | 36095 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36125 | 1 | — | 0570-back-pause.js |
| defineEach | 36127 | 12 | — | 0570-back-pause.js |
| backupApply | 36139 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36190 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36191 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36224 | 3 | — | 0580-boot.js |
| activeSkin | 36227 | 1 | — | 0580-boot.js |
| skinFace | 36229 | 6 | — | 0580-boot.js |
| openSettingAt | 36236 | 8 | — | 0580-boot.js |
| openThemes | 36245 | 5 | — | 0580-boot.js |
| closeSkinTip | 36255 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36256 | 21 | skinTip | 0580-boot.js |
| tellBars | 36280 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36290 | 7 | — | 0580-boot.js |
| addKeyHint | 36298 | 4 | — | 0580-boot.js |
| syncKeyHints | 36302 | 6 | — | 0580-boot.js |
| fitKeyHints | 36310 | 13 | — | 0580-boot.js |
| applyTheme | 36324 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36355 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36379 | 20 | — | 0580-boot.js |
| chooseLanguage | 36402 | 5 | — | 0580-boot.js |
| langAutoLabel | 36408 | 5 | — | 0580-boot.js |
| langAutoNote | 36413 | 1 | — | 0580-boot.js |
| setLanguage | 36414 | 25 | — | 0580-boot.js |
| boot | 36463 | 28 | — | 0580-boot.js |
| startupMark | 36496 | 8 | — | 0580-boot.js |
| startEngine | 36504 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
