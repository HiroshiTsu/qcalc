# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,681、ページの関数の一番上の関数 1,609、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22803 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30659 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29693 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24190 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5183 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22547 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25626 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27549 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13428 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34174 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16357 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24842 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21633 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32419 | 193 | tools | 0480-tools-1.js |
| openWhole | 8868 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18951 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31397 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20626 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19717 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16580 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21425 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29293 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11173 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32173 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17143 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25966 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16102 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15855 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14130 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21099 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11334 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1707 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2699 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27783 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1581 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10598 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1714 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2204 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2440 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26136 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7997 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2664 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26264 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29566 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1711 | 46 | 2 | keepLine, releaseKept |
| histSel | 1689 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1716 | 7 | 2 | liveCell, liveCellOff |
| page | 1998 | 7 | 2 | setPage, settingsChanged |
| sugData | 12250 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1691 | 5 | 2 | memAdd, memOp |
| backupTip | 36309 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1689 | 4 | 2 | closeNews, showNews |
| fromBand | 1717 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 557 | 3 | 2 | ansAgain, ansBack |
| committing | 5160 | 3 | 2 | commit, commitWork |
| stopping | 5160 | 3 | 2 | commit, commitWork |
| skinTip | 36374 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1689 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1716 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1787 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1715 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5160 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11707 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12250 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34995 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 45 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3259 | 11 | 1 | startEngine |
| ansNos | 1598 | 8 | 1 | setAnsNos |
| PRO | 1147 | 6 | 1 | proChanged |
| keysFolded | 2248 | 6 | 1 | foldKeys |
| dualKeys | 2204 | 5 | 1 | applyDualKeys |
| histTouching | 1730 | 4 | 1 | histTouchEnd |
| rpnKeys | 2157 | 4 | 1 | buildKeypad |
| digitsSeen | 26993 | 4 | 1 | digitsMark |
| histReveal | 1720 | 3 | 1 | revealHistLine |
| pinch | 1847 | 3 | 1 | bindPinch |
| engineName | 34508 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 567 | 2 | 1 | setAnsFromPage |
| liveRes | 1715 | 2 | 1 | showPreview |
| progEl | 2376 | 2 | 1 | progBand |
| previewTimer | 3259 | 2 | 1 | exprChanged |
| busyTimer | 5160 | 2 | 1 | commitWork |
| flashTimer | 5458 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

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
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 4 | — | 0020-helpers.js |
| copyText | 390 | 4 | — | 0020-helpers.js |
| openUrl | 394 | 4 | — | 0020-helpers.js |
| manualLang | 408 | 1 | — | 0020-helpers.js |
| manualUrl | 409 | 1 | — | 0020-helpers.js |
| manualPdf | 410 | 1 | — | 0020-helpers.js |
| loadManual | 411 | 11 | — | 0020-helpers.js |
| openManualWeb | 423 | 4 | — | 0020-helpers.js |
| openManual | 428 | 13 | — | 0020-helpers.js |
| renderManual | 441 | 32 | — | 0020-helpers.js |
| manualGo | 473 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 573 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| toInternal | 974 | 10 | — | 0050-number-format.js |
| basedPoint | 985 | 1 | — | 0050-number-format.js |
| toDisplay | 987 | 8 | — | 0050-number-format.js |
| mathSource | 1012 | 13 | — | 0050-number-format.js |
| commaMath | 1026 | 17 | — | 0050-number-format.js |
| decSign | 1044 | 1 | — | 0050-number-format.js |
| digitSpaces | 1056 | 23 | — | 0050-number-format.js |
| groupedRun | 1082 | 11 | — | 0050-number-format.js |
| barsProblem | 1096 | 5 | — | 0050-number-format.js |
| formatProblem | 1102 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1148 | 8 | — | 0060-pro.js |
| proOffered | 1156 | 1 | — | 0060-pro.js |
| hasPro | 1157 | 1 | — | 0060-pro.js |
| proGate | 1228 | 6 | — | 0060-pro.js |
| maxPrecision | 1234 | 1 | — | 0060-pro.js |
| try3dLeft | 1244 | 4 | — | 0060-pro.js |
| can3d | 1248 | 1 | — | 0060-pro.js |
| may3d | 1250 | 1 | — | 0060-pro.js |
| open3dOk | 1252 | 6 | — | 0060-pro.js |
| startTry3d | 1258 | 6 | — | 0060-pro.js |
| endTry3d | 1265 | 7 | — | 0060-pro.js |
| showTry3d | 1272 | 1 | — | 0060-pro.js |
| trycadLeft | 1277 | 1 | — | 0060-pro.js |
| trycadMark | 1281 | 1 | — | 0060-pro.js |
| trycadWasOn | 1282 | 1 | — | 0060-pro.js |
| cadOk | 1283 | 12 | — | 0060-pro.js |
| endTrycad | 1295 | 6 | — | 0060-pro.js |
| left3d | 1303 | 6 | — | 0060-pro.js |
| reviewApi | 1333 | 4 | — | 0060-pro.js |
| reviewRec | 1337 | 1 | — | 0060-pro.js |
| installTime | 1345 | 6 | — | 0060-pro.js |
| reviewWhy | 1352 | 22 | — | 0060-pro.js |
| reviewMoment | 1375 | 6 | — | 0060-pro.js |
| askReview | 1381 | 6 | — | 0060-pro.js |
| reviewNote | 1387 | 1 | — | 0060-pro.js |
| noteUse | 1393 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1398 | 9 | — | 0060-pro.js |
| reviewDone | 1408 | 7 | — | 0060-pro.js |
| decimalsOnly | 1422 | 1 | — | 0060-pro.js |
| optsFor | 1423 | 4 | — | 0060-pro.js |
| addNotes | 1430 | 4 | — | 0060-pro.js |
| exactBeside | 1437 | 4 | — | 0060-pro.js |
| plainerForms | 1441 | 17 | — | 0060-pro.js |
| engineOpts | 1458 | 7 | — | 0060-pro.js |
| timeLimit | 1488 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1506 | 14 | — | 0070-history.js |
| histLineCheck | 1546 | 16 | — | 0070-history.js |
| validAnsNo | 1562 | 1 | — | 0070-history.js |
| histNoOf | 1580 | 1 | — | 0070-history.js |
| numberLines | 1583 | 6 | histNo | 0070-history.js |
| ansSkip | 1597 | 1 | — | 0070-history.js |
| setAnsNos | 1606 | 4 | ansNos | 0070-history.js |
| ansOf | 1612 | 13 | — | 0070-history.js |
| ansFollowHistory | 1627 | 12 | — | 0070-history.js |
| ansNowIndex | 1640 | 6 | — | 0070-history.js |
| toAsk | 1661 | 1 | — | 0070-history.js |
| askUses | 1662 | 16 | — | 0070-history.js |
| saveHistoryNow | 1679 | 1 | — | 0070-history.js |
| trimHistory | 1682 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1741 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1747 | 1 | — | 0080-elements-1.js |
| histUser | 1748 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1749 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1775 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1790 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1801 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1823 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1829 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1848 | 1 | — | 0080-elements-1.js |
| pinchApply | 1851 | 9 | — | 0080-elements-1.js |
| freezeLong | 1864 | 9 | — | 0080-elements-1.js |
| thawLong | 1873 | 1 | — | 0080-elements-1.js |
| bindPinch | 1874 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1984 | 1 | — | 0080-elements-1.js |
| makeKey | 2023 | 44 | — | 0080-elements-1.js |
| bindPress | 2070 | 26 | — | 0080-elements-1.js |
| openVarPop | 2099 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2113 | 1 | — | 0080-elements-1.js |
| symPage | 2117 | 23 | — | 0080-elements-1.js |
| symFields | 2141 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2158 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2206 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2229 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2230 | 12 | — | 0080-elements-1.js |
| foldKeys | 2249 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2265 | 35 | — | 0080-elements-1.js |
| setPage | 2300 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2313 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2326 | 9 | — | 0080-elements-1.js |
| progOn | 2346 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2347 | 4 | — | 0080-elements-1.js |
| progType | 2352 | 7 | — | 0080-elements-1.js |
| progInt | 2360 | 5 | — | 0080-elements-1.js |
| progParts | 2365 | 11 | — | 0080-elements-1.js |
| progBand | 2377 | 10 | progEl | 0080-elements-1.js |
| progSave | 2387 | 1 | — | 0080-elements-1.js |
| rpnClean | 2403 | 10 | — | 0080-elements-1.js |
| rpnItem | 2414 | 8 | — | 0080-elements-1.js |
| rpnLine | 2423 | 1 | — | 0080-elements-1.js |
| rpnFill | 2425 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2432 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2439 | 1 | — | 0080-elements-1.js |
| rpnSave | 2441 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2442 | 1 | — | 0080-elements-1.js |
| rpnKey | 2446 | 7 | — | 0080-elements-1.js |
| rpnArg | 2456 | 14 | — | 0080-elements-1.js |
| rpnWork | 2473 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2483 | 1 | — | 0080-elements-1.js |
| rpnTake | 2484 | 15 | — | 0080-elements-1.js |
| rpnOp | 2499 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2524 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2535 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2546 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2552 | 7 | — | 0080-elements-1.js |
| rpnShown | 2563 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2576 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2607 | 6 | — | 0080-elements-1.js |
| progRefresh | 2614 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2619 | 37 | — | 0080-elements-1.js |
| offerUndo | 2665 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2670 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2688 | 8 | — | 0080-elements-1.js |
| tgt | 2700 | 1 | — | 0080-elements-1.js |
| targetChanged | 2701 | 1 | — | 0080-elements-1.js |
| boxSelected | 2703 | 1 | — | 0080-elements-1.js |
| insert | 2704 | 32 | — | 0080-elements-1.js |
| naturalKey | 2741 | 17 | — | 0080-elements-1.js |
| naturalMove | 2760 | 11 | — | 0080-elements-1.js |
| mlOn | 2778 | 1 | — | 0080-elements-1.js |
| mlSetup | 2789 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2818 | 1 | — | 0080-elements-1.js |
| mlFromField | 2821 | 12 | — | 0080-elements-1.js |
| mlChanged | 2834 | 12 | — | 0080-elements-1.js |
| mlWords | 2847 | 5 | — | 0080-elements-1.js |
| mlTeX | 2857 | 15 | — | 0080-elements-1.js |
| mlInsert | 2873 | 11 | — | 0080-elements-1.js |
| mlAction | 2885 | 9 | — | 0080-elements-1.js |
| action | 2894 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2984 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3102 | 14 | — | 0080-elements-1.js |
| autosize | 3116 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3138 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3145 | 15 | — | 0080-elements-1.js |
| revealX | 3160 | 15 | — | 0080-elements-1.js |
| focusExpr | 3175 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3193 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3226 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3242 | 7 | — | 0090-elements-2.js |
| normalizeField | 3249 | 7 | — | 0090-elements-2.js |
| noteField | 3266 | 9 | — | 0090-elements-2.js |
| stepField | 3275 | 13 | — | 0090-elements-2.js |
| syncTyping | 3290 | 1 | — | 0090-elements-2.js |
| exprChanged | 3291 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3312 | 1 | — | 0090-elements-2.js |
| asRead | 3313 | 1 | — | 0090-elements-2.js |
| treeProblem | 3315 | 16 | — | 0090-elements-2.js |
| isOpen | 3332 | 1 | — | 0090-elements-2.js |
| updateMathView | 3336 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3366 | 8 | — | 0090-elements-2.js |
| mathMarks | 3377 | 9 | — | 0090-elements-2.js |
| naturalSource | 3389 | 8 | — | 0090-elements-2.js |
| revealAt | 3397 | 10 | — | 0090-elements-2.js |
| revealIn | 3408 | 5 | — | 0090-elements-2.js |
| inputNotes | 3445 | 74 | — | 0090-elements-2.js |
| withNotes | 3521 | 10 | — | 0090-elements-2.js |
| previewFor | 3533 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3558 | 9 | — | 0090-elements-2.js |
| previewRefs | 3570 | 9 | — | 0090-elements-2.js |
| runPreview | 3579 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3616 | 16 | — | 0090-elements-2.js |
| shownText | 3633 | 6 | — | 0090-elements-2.js |
| displayResult | 3639 | 6 | — | 0090-elements-2.js |
| copyResultText | 3647 | 5 | — | 0090-elements-2.js |
| latexOf | 3655 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3689 | 20 | — | 0090-elements-2.js |
| ungroupText | 3711 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3717 | 4 | — | 0090-elements-2.js |
| resultText | 3721 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3732 | 40 | — | 0090-elements-2.js |
| supText | 3785 | 1 | — | 0090-elements-2.js |
| topApprox | 3787 | 13 | — | 0090-elements-2.js |
| resultLines | 3801 | 7 | — | 0090-elements-2.js |
| hasUnits | 3809 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3815 | 7 | — | 0090-elements-2.js |
| numberNodes | 3825 | 41 | — | 0090-elements-2.js |
| plainInto | 3867 | 14 | — | 0090-elements-2.js |
| groupText | 3887 | 14 | — | 0090-elements-2.js |
| mathWords | 3905 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3969 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4000 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4037 | 7 | — | 0090-elements-2.js |
| showResult | 4044 | 20 | — | 0090-elements-2.js |
| showReply | 4064 | 1 | — | 0090-elements-2.js |
| fitLines | 4067 | 27 | — | 0090-elements-2.js |
| isMathWord | 4097 | 1 | — | 0090-elements-2.js |
| mathResult | 4100 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4240 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4241 | 6 | — | 0090-elements-2.js |
| localMessage | 4247 | 13 | — | 0090-elements-2.js |
| sayable | 4268 | 1 | — | 0090-elements-2.js |
| POLE | 4269 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4270 | 1 | — | 0090-elements-2.js |
| typedCall | 4272 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4276 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4287 | 1 | — | 0100-giac-1.js |
| casKind | 4291 | 4 | — | 0100-giac-1.js |
| lateReply | 4295 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4297 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4308 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4309 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4319 | 7 | — | 0100-giac-1.js |
| casHint | 4327 | 13 | — | 0100-giac-1.js |
| casLoad | 4343 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4347 | 9 | — | 0100-giac-1.js |
| casFailText | 4358 | 1 | — | 0100-giac-1.js |
| casPlain | 4365 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4366 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4371 | 6 | — | 0100-giac-1.js |
| casSame | 4379 | 5 | — | 0100-giac-1.js |
| casNum | 4400 | 7 | — | 0100-giac-1.js |
| casClose | 4409 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4413 | 1 | — | 0100-giac-1.js |
| listOf | 4414 | 1 | — | 0100-giac-1.js |
| casCheck | 4415 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4522 | 4 | — | 0100-giac-1.js |
| casDefinite | 4531 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4583 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4613 | 21 | — | 0100-giac-1.js |
| topSplit | 4635 | 9 | — | 0100-giac-1.js |
| casAngled | 4649 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4655 | 12 | — | 0100-giac-1.js |
| casSigned | 4670 | 9 | — | 0100-giac-1.js |
| casTry | 4679 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4816 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4837 | 64 | — | 0100-giac-1.js |
| whyNone | 4902 | 6 | — | 0100-giac-1.js |
| topArgs | 4909 | 10 | — | 0100-giac-1.js |
| orderNote | 4923 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4926 | 1 | — | 0100-giac-1.js |
| engineForm | 4927 | 1 | — | 0100-giac-1.js |
| exactAgain | 4938 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4949 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4987 | 15 | — | 0100-giac-1.js |
| quantityName | 5002 | 1 | — | 0100-giac-1.js |
| dimText | 5004 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5016 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5021 | 25 | — | 0100-giac-1.js |
| showPreview | 5054 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5066 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5067 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5068 | 36 | — | 0100-giac-1.js |
| inchHint | 5107 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5118 | 1 | — | 0100-giac-1.js |
| symbolNote | 5121 | 20 | — | 0100-giac-1.js |
| inchNote | 5141 | 11 | — | 0100-giac-1.js |
| cutMessage | 5153 | 6 | — | 0100-giac-1.js |
| commit | 5171 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5183 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5452 | 1 | — | 0100-giac-1.js |
| keptStale | 5453 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5455 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5459 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5466 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5510 | 19 | — | 0100-giac-1.js |
| releaseKept | 5531 | 31 | kept | 0100-giac-1.js |
| keptCut | 5568 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5616 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5640 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5650 | 16 | — | 0100-giac-1.js |
| definitionMade | 5666 | 24 | — | 0100-giac-1.js |
| setInput | 5690 | 11 | — | 0100-giac-1.js |
| hasAns | 5707 | 1 | — | 0110-giac-2.js |
| ansResolved | 5708 | 14 | — | 0110-giac-2.js |
| ansAgain | 5727 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5751 | 7 | — | 0110-giac-2.js |
| announce | 5783 | 7 | — | 0110-giac-2.js |
| formBoxes | 5816 | 1 | — | 0110-giac-2.js |
| cfRow | 5818 | 1 | — | 0110-giac-2.js |
| cfCol | 5819 | 1 | — | 0110-giac-2.js |
| cfOp | 5820 | 1 | — | 0110-giac-2.js |
| cfBig | 5821 | 1 | — | 0110-giac-2.js |
| cfT | 5822 | 1 | — | 0110-giac-2.js |
| cfLbl | 5823 | 1 | — | 0110-giac-2.js |
| textWidth | 5923 | 1 | — | 0110-giac-2.js |
| cfTeX | 5925 | 1 | — | 0110-giac-2.js |
| renderTeX | 5926 | 4 | — | 0110-giac-2.js |
| scanBox | 5934 | 11 | — | 0110-giac-2.js |
| boxText | 5946 | 5 | — | 0110-giac-2.js |
| isName | 5951 | 1 | — | 0110-giac-2.js |
| asUnknown | 5954 | 5 | — | 0110-giac-2.js |
| formUnknown | 5962 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5964 | 9 | — | 0110-giac-2.js |
| formVar | 5974 | 5 | — | 0110-giac-2.js |
| formValue | 5979 | 10 | — | 0110-giac-2.js |
| eqNames | 5990 | 4 | — | 0110-giac-2.js |
| countEq | 5994 | 1 | — | 0110-giac-2.js |
| formProblems | 5996 | 36 | — | 0110-giac-2.js |
| formMissing | 6033 | 9 | — | 0110-giac-2.js |
| openForm | 6043 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6166 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6228 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6252 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6302 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6306 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6341 | 7 | — | 0110-giac-2.js |
| showCellPos | 6348 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6353 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6381 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6391 | 1 | — | 0110-giac-2.js |
| buildEquations | 6392 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6426 | 2 | — | 0110-giac-2.js |
| removeEquation | 6428 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6439 | 6 | — | 0110-giac-2.js |
| eqSide | 6446 | 5 | — | 0110-giac-2.js |
| solveExpr | 6451 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6465 | 4 | — | 0110-giac-2.js |
| closeForm | 6469 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6481 | 4 | — | 0110-giac-2.js |
| focusBox | 6488 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6497 | 11 | — | 0110-giac-2.js |
| formEnter | 6511 | 17 | — | 0110-giac-2.js |
| formChanged | 6528 | 68 | — | 0110-giac-2.js |
| revealResult | 6600 | 14 | — | 0110-giac-2.js |
| formInsert | 6615 | 17 | — | 0110-giac-2.js |
| formCalculate | 6632 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6665 | 8 | — | 0110-giac-2.js |
| formRestore | 6673 | 8 | — | 0110-giac-2.js |
| formRemember | 6682 | 19 | — | 0110-giac-2.js |
| keepDraft | 6704 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6709 | 5 | — | 0110-giac-2.js |
| formStep | 6715 | 14 | — | 0110-giac-2.js |
| formClear | 6729 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6740 | 23 | — | 0110-giac-2.js |
| matrixCells | 6764 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6774 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6787 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6804 | 11 | — | 0110-giac-2.js |
| pasteValue | 6817 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6825 | 10 | — | 0110-giac-2.js |
| pastedValues | 6836 | 12 | — | 0110-giac-2.js |
| pasteText | 6850 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6856 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6923 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6932 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6961 | 27 | — | 0110-giac-2.js |
| parseBlock | 6988 | 17 | — | 0110-giac-2.js |
| formPaste | 7005 | 42 | — | 0110-giac-2.js |
| splitTop | 7049 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7060 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7103 | 9 | — | 0110-giac-2.js |
| hasX | 7118 | 1 | — | 0110-giac-2.js |
| r6 | 7119 | 1 | — | 0110-giac-2.js |
| eqVars | 7120 | 4 | — | 0110-giac-2.js |
| formGraphable | 7124 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7144 | 12 | — | 0110-giac-2.js |
| around | 7156 | 1 | — | 0110-giac-2.js |
| pairText | 7157 | 1 | — | 0110-giac-2.js |
| formGraph | 7158 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7242 | 11 | — | 0120-giac-3.js |
| plotSystem | 7254 | 15 | — | 0120-giac-3.js |
| matrixRows | 7280 | 15 | — | 0120-giac-3.js |
| graphRoute | 7295 | 32 | — | 0120-giac-3.js |
| graphOf | 7327 | 23 | — | 0120-giac-3.js |
| graphLabel | 7351 | 2 | — | 0120-giac-3.js |
| plottable | 7358 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7367 | 1 | — | 0120-giac-3.js |
| beforeClose | 7369 | 4 | — | 0120-giac-3.js |
| selectBox | 7375 | 17 | — | 0120-giac-3.js |
| firstPart | 7394 | 1 | — | 0120-giac-3.js |
| referenceParts | 7408 | 1 | — | 0120-giac-3.js |
| referenceText | 7409 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7410 | 1 | — | 0120-giac-3.js |
| lineRefs | 7412 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7413 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7435 | 16 | — | 0120-giac-3.js |
| rowValue | 7481 | 8 | — | 0120-giac-3.js |
| insertText | 7492 | 1 | — | 0120-giac-3.js |
| wrapValue | 7493 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7496 | 7 | — | 0120-giac-3.js |
| roundHowText | 7504 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7510 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7516 | 1 | — | 0120-giac-3.js |
| sureZeros | 7521 | 5 | — | 0120-giac-3.js |
| farFrom | 7527 | 8 | — | 0120-giac-3.js |
| halfUlp | 7536 | 1 | — | 0120-giac-3.js |
| keptValue | 7544 | 7 | — | 0120-giac-3.js |
| applyUnc | 7553 | 1 | — | 0120-giac-3.js |
| settlePM | 7558 | 1 | — | 0120-giac-3.js |
| settleUnc | 7563 | 22 | — | 0120-giac-3.js |
| pmRight | 7602 | 1 | — | 0120-giac-3.js |
| lossKind | 7603 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7618 | 1 | — | 0120-giac-3.js |
| lossFound | 7621 | 18 | — | 0120-giac-3.js |
| settleLoss | 7641 | 34 | — | 0120-giac-3.js |
| lossPreview | 7677 | 6 | — | 0120-giac-3.js |
| decParts | 7685 | 1 | — | 0120-giac-3.js |
| sigDigits | 7687 | 1 | — | 0120-giac-3.js |
| roundSig | 7689 | 1 | — | 0120-giac-3.js |
| decAgree | 7691 | 1 | — | 0120-giac-3.js |
| curPrecision | 7693 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7697 | 1 | — | 0120-giac-3.js |
| ansBack | 7713 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7731 | 1 | — | 0120-giac-3.js |
| bigGet | 7737 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7740 | 1 | — | 0120-giac-3.js |
| bigTried | 7741 | 1 | — | 0120-giac-3.js |
| hpGet | 7742 | 1 | — | 0120-giac-3.js |
| selUnc | 7746 | 5 | — | 0120-giac-3.js |
| lineUsable | 7752 | 1 | — | 0120-giac-3.js |
| refApprox | 7754 | 6 | — | 0120-giac-3.js |
| refineRefs | 7764 | 36 | — | 0120-giac-3.js |
| askExact | 7806 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7814 | 10 | — | 0120-giac-3.js |
| knowSure | 7826 | 26 | — | 0120-giac-3.js |
| sureRefs | 7853 | 1 | — | 0120-giac-3.js |
| lineAgain | 7859 | 1 | — | 0120-giac-3.js |
| ungrouped | 7860 | 1 | — | 0120-giac-3.js |
| bigExact | 7861 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7903 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7915 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7921 | 4 | — | 0120-giac-3.js |
| insertResult | 7926 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7964 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7973 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7975 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7981 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7982 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7990 | 1 | — | 0120-giac-3.js |
| renderHistory | 7998 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8037 | 4 | — | 0120-giac-3.js |
| drawOlder | 8041 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8056 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8060 | 12 | — | 0120-giac-3.js |
| historyItem | 8073 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8136 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8162 | 16 | — | 0120-giac-3.js |
| oneItems | 8184 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8185 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8186 | 11 | — | 0120-giac-3.js |
| oneLines | 8197 | 14 | — | 0120-giac-3.js |
| edgeFade | 8213 | 6 | — | 0120-giac-3.js |
| fadeSel | 8223 | 1 | — | 0120-giac-3.js |
| fadesIn | 8224 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8237 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8246 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8272 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8323 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8324 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8332 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8366 | 93 | — | 0120-giac-3.js |
| functionOfX | 8462 | 8 | — | 0120-giac-3.js |
| outerParens | 8471 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8490 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8549 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8559 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8569 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8582 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8586 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8598 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8600 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8613 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8636 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8642 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8643 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8650 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8680 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8681 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8685 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8703 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8821 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8868 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9054 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9116 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9148 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9169 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10283 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10297 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10300 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10306 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10307 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10324 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10328 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10329 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10341 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10351 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10413 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10453 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10582 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10624 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10631 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10632 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10644 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10645 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10646 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10647 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10653 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10679 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10687 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10753 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10795 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10804 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10813 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10822 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10832 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10846 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10862 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10867 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10879 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10880 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10882 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10885 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10891 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10903 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10904 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10906 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10915 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10930 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10941 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10942 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10959 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10975 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10990 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11004 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11005 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11007 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11053 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11071 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11079 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11100 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11101 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11112 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11125 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11159 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11173 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11326 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11335 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11353 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11362 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11383 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11389 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11410 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11416 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11426 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11441 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11473 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11478 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11517 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11546 | 17 | — | 0150-a-line-of-the.js |
| panel | 11565 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11610 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11679 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11687 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11708 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11713 | 14 | — | 0160-examples.js |
| runStarter | 11727 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11737 | 1 | — | 0160-examples.js |
| useExample | 11879 | 5 | — | 0160-examples.js |
| openExamples | 11884 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11918 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11953 | 7 | — | 0170-catalogs.js |
| catName | 11997 | 1 | — | 0170-catalogs.js |
| openCatalog | 12116 | 73 | — | 0170-catalogs.js |
| catalogRow | 12189 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12223 | 11 | — | 0170-catalogs.js |
| useItem | 12234 | 5 | — | 0170-catalogs.js |
| unitText | 12276 | 5 | — | 0170-catalogs.js |
| loadSugData | 12281 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12288 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12316 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12332 | 15 | — | 0170-catalogs.js |
| unitsIn | 12349 | 14 | — | 0170-catalogs.js |
| unitNote | 12363 | 1 | — | 0170-catalogs.js |
| conversionChips | 12398 | 13 | — | 0170-catalogs.js |
| nameChips | 12413 | 40 | — | 0170-catalogs.js |
| unitCategory | 12454 | 4 | — | 0170-catalogs.js |
| showSuggest | 12458 | 11 | — | 0170-catalogs.js |
| applySuggest | 12470 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12491 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12533 | 62 | — | 0170-catalogs.js |
| argContext | 12600 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12618 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12654 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12682 | 1 | — | 0180-plot.js |
| topParts | 12684 | 12 | — | 0180-plot.js |
| topEquals | 12697 | 9 | — | 0180-plot.js |
| lineItems | 12709 | 28 | — | 0180-plot.js |
| equal2dKey | 12741 | 1 | — | 0180-plot.js |
| equal2dFor | 12742 | 9 | — | 0180-plot.js |
| plotItems | 12751 | 7 | — | 0180-plot.js |
| itemDefines | 12761 | 1 | — | 0180-plot.js |
| boxKind | 12776 | 1 | — | 0180-plot.js |
| tRange | 12778 | 1 | — | 0180-plot.js |
| sampleCurve | 12780 | 27 | — | 0180-plot.js |
| marchCells | 12809 | 48 | — | 0180-plot.js |
| gridAxis | 12857 | 1 | — | 0180-plot.js |
| computeImplicit | 12859 | 50 | — | 0180-plot.js |
| implicitWindow | 12910 | 8 | — | 0180-plot.js |
| shownExpr | 12921 | 1 | — | 0180-plot.js |
| setItems | 12922 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12962 | 1 | — | 0190-sliders.js |
| sliderLetters | 12964 | 10 | — | 0190-sliders.js |
| withSliders | 12975 | 7 | — | 0190-sliders.js |
| sliderOf | 12985 | 9 | — | 0190-sliders.js |
| sliderSet | 12994 | 5 | — | 0190-sliders.js |
| sliderValues | 12999 | 5 | — | 0190-sliders.js |
| sliderShown | 13004 | 1 | — | 0190-sliders.js |
| sliderBox | 13007 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13135 | 22 | — | 0190-sliders.js |
| sliderGif | 13159 | 39 | — | 0190-sliders.js |
| frameWithBand | 13199 | 12 | — | 0190-sliders.js |
| closedCurve | 13213 | 6 | — | 0190-sliders.js |
| selfCrossings | 13225 | 35 | — | 0190-sliders.js |
| crossesItself | 13260 | 38 | — | 0190-sliders.js |
| overlapShare | 13301 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13337 | 1 | — | 0190-sliders.js |
| curveValue | 13338 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13354 | 23 | — | 0190-sliders.js |
| computeCurves | 13377 | 12 | — | 0190-sliders.js |
| curvesBox | 13390 | 8 | — | 0190-sliders.js |
| drawCurves | 13398 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13418 | 10 | — | 0190-sliders.js |
| openPlot | 13428 | 207 | — | 0190-sliders.js |
| openPlotWith | 13643 | 30 | — | 0190-sliders.js |
| askEngine | 13678 | 4 | — | 0190-sliders.js |
| askNumber | 13687 | 4 | — | 0190-sliders.js |
| askText | 13693 | 1 | — | 0190-sliders.js |
| withoutC | 13697 | 8 | — | 0190-sliders.js |
| applyPending | 13706 | 45 | — | 0190-sliders.js |
| compute | 13751 | 98 | — | 0190-sliders.js |
| autoView | 13849 | 50 | — | 0190-sliders.js |
| ctlRoom | 13900 | 4 | — | 0190-sliders.js |
| withoutRoom | 13905 | 5 | — | 0190-sliders.js |
| gifRoom | 13911 | 5 | — | 0190-sliders.js |
| niceStep | 13916 | 6 | — | 0190-sliders.js |
| engineNum | 13923 | 3 | — | 0190-sliders.js |
| fmt | 13927 | 7 | — | 0190-sliders.js |
| gridValues | 13936 | 8 | — | 0190-sliders.js |
| viewOk | 13945 | 4 | — | 0190-sliders.js |
| draw | 13949 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14060 | 27 | — | 0190-sliders.js |
| shortValue | 14089 | 10 | — | 0190-sliders.js |
| zoom | 14099 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14130 | 134 | — | 0190-sliders.js |
| showPoint | 14264 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14290 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14338 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14339 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14344 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14360 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14364 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14365 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14380 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14409 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14419 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14440 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14503 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14514 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14525 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14535 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14561 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14577 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14598 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14612 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14631 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14651 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14664 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14693 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14698 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14711 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14721 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14741 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14764 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14770 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14777 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14796 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14827 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14839 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14852 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14854 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14859 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14865 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14866 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14868 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14869 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14876 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14887 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14915 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14983 | 62 | — | 0230-area.js |
| syncAreaBox | 15046 | 8 | — | 0230-area.js |
| setAreaOpen | 15056 | 11 | — | 0230-area.js |
| revToggled | 15069 | 11 | — | 0230-area.js |
| revFailed | 15088 | 6 | — | 0230-area.js |
| revLit | 15094 | 1 | — | 0230-area.js |
| revTo3d | 15095 | 25 | — | 0230-area.js |
| revHint | 15122 | 13 | — | 0230-area.js |
| revReady | 15137 | 7 | — | 0230-area.js |
| buildShapes | 15148 | 27 | — | 0230-area.js |
| buildShapes2d | 15175 | 1 | — | 0230-area.js |
| drawShape2d | 15178 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15190 | 23 | — | 0230-area.js |
| areaG | 15213 | 1 | — | 0230-area.js |
| areaTyped | 15217 | 1 | — | 0230-area.js |
| areaPairChanged | 15218 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15290 | 16 | — | 0230-area.js |
| findCrossings | 15310 | 35 | — | 0230-area.js |
| crossingsOver | 15348 | 12 | — | 0230-area.js |
| niceNumber | 15362 | 14 | — | 0230-area.js |
| short | 15376 | 1 | — | 0230-area.js |
| numberPart | 15378 | 4 | — | 0230-area.js |
| splitRoots | 15383 | 8 | — | 0230-area.js |
| computeArea | 15394 | 11 | — | 0230-area.js |
| areaNotDrawn | 15406 | 10 | — | 0230-area.js |
| areaKey | 15417 | 4 | — | 0230-area.js |
| showAreaMode | 15421 | 7 | — | 0230-area.js |
| setAreaMode | 15428 | 11 | — | 0230-area.js |
| revealArea | 15440 | 9 | — | 0230-area.js |
| computeAreaOnly | 15450 | 75 | — | 0230-area.js |
| seriesY | 15527 | 11 | — | 0230-area.js |
| drawArea | 15538 | 88 | — | 0230-area.js |
| fmtK | 15627 | 5 | — | 0230-area.js |
| revState | 15633 | 4 | — | 0230-area.js |
| revUndoable | 15637 | 12 | — | 0230-area.js |
| revRestore | 15649 | 7 | — | 0230-area.js |
| revOpen | 15657 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15676 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15677 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15679 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15684 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15696 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15699 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15714 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15748 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15755 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15763 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15784 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15794 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15798 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15853 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15855 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15993 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16020 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16102 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16246 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16278 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16291 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16307 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16308 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16310 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16322 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16335 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16342 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16346 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16357 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16563 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16580 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16745 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16763 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16766 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16790 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16810 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16817 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16842 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16855 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16921 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17034 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17069 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17082 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17112 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17134 | 1 | — | 0260-volume.js |
| shapeTo3d | 17136 | 7 | — | 0260-volume.js |
| buildVolume3d | 17143 | 143 | — | 0260-volume.js |
| volumeAuto | 17288 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17300 | 6 | — | 0260-volume.js |
| drawSphere | 17308 | 26 | — | 0260-volume.js |
| clearVolume | 17335 | 8 | — | 0260-volume.js |
| setVolumeShade | 17345 | 15 | — | 0260-volume.js |
| solidNow | 17368 | 7 | — | 0260-volume.js |
| showSolidValues | 17375 | 17 | — | 0260-volume.js |
| solidRefresh | 17393 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17398 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17405 | 30 | — | 0260-volume.js |
| volumeSetup | 17436 | 10 | — | 0260-volume.js |
| realRegion | 17456 | 10 | — | 0260-volume.js |
| findRealRegion | 17466 | 58 | — | 0260-volume.js |
| signChanges | 17525 | 9 | — | 0260-volume.js |
| polar | 17534 | 1 | — | 0260-volume.js |
| regionExpr | 17537 | 6 | — | 0260-volume.js |
| regionNumeric | 17545 | 10 | — | 0260-volume.js |
| regionDigits | 17556 | 1 | — | 0260-volume.js |
| regionExact | 17562 | 1 | — | 0260-volume.js |
| regionIntegral | 17565 | 9 | — | 0260-volume.js |
| aboutValue | 17575 | 1 | — | 0260-volume.js |
| computeVolume | 17578 | 32 | — | 0260-volume.js |
| encOffer | 17613 | 9 | — | 0260-volume.js |
| computeSurface | 17624 | 64 | — | 0260-volume.js |
| encD | 17711 | 1 | — | 0260-volume.js |
| encGrid | 17713 | 5 | — | 0260-volume.js |
| encParts | 17719 | 22 | — | 0260-volume.js |
| encEdge | 17743 | 14 | — | 0260-volume.js |
| nearSimples | 17758 | 12 | — | 0260-volume.js |
| nearSimple | 17770 | 1 | — | 0260-volume.js |
| shiftSq | 17772 | 1 | — | 0260-volume.js |
| encValues | 17774 | 1 | — | 0260-volume.js |
| encRound | 17776 | 39 | — | 0260-volume.js |
| encRect | 17817 | 33 | — | 0260-volume.js |
| encSum | 17852 | 28 | — | 0260-volume.js |
| encNumeric | 17882 | 6 | — | 0260-volume.js |
| encText | 17889 | 12 | — | 0260-volume.js |
| encExpr | 17903 | 13 | — | 0260-volume.js |
| encIntegral | 17918 | 20 | — | 0260-volume.js |
| encRegion | 17941 | 34 | — | 0260-volume.js |
| computeEnclosed | 17976 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18066 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18067 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18080 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18092 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18113 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18115 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18215 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18288 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18305 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18305 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18307 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18314 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18329 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18337 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18343 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18377 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18387 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18399 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18483 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18489 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18498 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18570 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18572 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18581 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18606 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18637 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18703 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18723 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18736 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18747 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18748 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18754 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18804 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18805 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18811 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18835 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18844 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18875 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18882 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18885 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18892 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18910 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18914 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18938 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18945 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18950 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18951 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19135 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19148 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19198 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19206 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19222 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19256 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19274 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19275 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19282 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19288 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19300 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19305 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19320 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19339 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19360 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19410 | 10 | — | 0290-3d-plot-1.js |
| labText | 19421 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19424 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19425 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19436 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19451 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19456 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19475 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19490 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19519 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19521 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19523 | 1 | — | 0290-3d-plot-1.js |
| digits | 19525 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19535 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19539 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19546 | 29 | — | 0290-3d-plot-1.js |
| digText | 19576 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19585 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19587 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19589 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19593 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19605 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19685 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19694 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19710 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19717 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19890 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19917 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19946 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19967 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19979 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19992 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20005 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20063 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20066 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20095 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20173 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20204 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20245 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20290 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20297 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20303 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20312 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20317 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20323 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20324 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20325 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20329 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20330 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20331 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20339 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20391 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20415 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20472 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20502 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20533 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20557 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20564 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20619 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20626 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20837 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20856 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20899 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20902 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20903 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20905 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20909 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20915 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21030 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21079 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21099 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21234 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21247 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21304 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21425 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21590 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21633 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21833 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21854 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21856 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21867 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21886 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21917 | 1 | — | 0310-3d-plot-3.js |
| pp | 21919 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21922 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21929 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21939 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21946 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21984 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22024 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22032 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22039 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22069 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22071 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22078 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22095 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22109 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22184 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22299 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22369 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22398 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22451 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22476 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22535 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22547 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22799 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22803 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23586 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23599 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23620 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23651 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23871 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23874 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23883 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23884 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23886 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23889 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23890 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23896 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23908 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23921 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23954 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23968 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23988 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24011 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24035 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24056 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24071 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24091 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24117 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24127 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24151 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24164 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24190 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24727 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24733 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24735 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24754 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24812 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24816 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24822 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24830 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24842 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25046 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25049 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25052 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25053 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25054 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25080 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25087 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25099 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25108 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25128 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25151 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25157 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25161 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25180 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25218 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25262 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25296 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25298 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25299 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25305 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25307 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25319 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25332 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25344 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25355 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25374 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25387 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25409 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25416 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25428 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25433 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25478 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25506 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25521 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25558 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25626 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25846 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25871 | 14 | — | 0380-user-definitions.js |
| noteNames | 25886 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25902 | 27 | — | 0380-user-definitions.js |
| renameDef | 25933 | 9 | — | 0380-user-definitions.js |
| defsNow | 25943 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25949 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25965 | 1 | — | 0380-user-definitions.js |
| openDefs | 25966 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26110 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26118 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26137 | 9 | — | 0390-exchange-rates.js |
| openRates | 26146 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26180 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26190 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26191 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26200 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26211 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26221 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26265 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26286 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26298 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26311 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26324 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26325 | 28 | — | 0400-history-search-selection.js |
| selKey | 26358 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26359 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26383 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26408 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26416 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26445 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26453 | 12 | — | 0400-history-search-selection.js |
| selMore | 26465 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26538 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26543 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26555 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26556 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26572 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26581 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26606 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26631 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26645 | 7 | — | 0410-memory-keys.js |
| showMemory | 26652 | 9 | — | 0410-memory-keys.js |
| memOp | 26667 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26684 | 3 | — | 0410-memory-keys.js |
| memAdd | 26687 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26738 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26755 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26765 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26771 | 5 | — | 0420-what-is-new.js |
| closeNews | 26778 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26779 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26824 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26848 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26851 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26862 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26864 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26893 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26903 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26908 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26917 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26967 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26969 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26985 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26994 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27003 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27021 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27043 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27061 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27070 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27105 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27126 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27150 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27171 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27172 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27186 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27198 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27213 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27317 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27324 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27352 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27358 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27367 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27374 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27383 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27388 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27393 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27394 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27395 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27404 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27409 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27420 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27427 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27451 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27454 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27471 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27502 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27509 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27512 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27515 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27519 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27530 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27549 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27768 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27786 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27788 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27796 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27799 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27808 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27815 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27822 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27850 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27851 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27855 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27867 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27881 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27943 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27976 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28067 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28080 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28113 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28176 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28178 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28214 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28241 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28247 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28260 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28269 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28274 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28335 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28345 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28355 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28458 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28533 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28583 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28656 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28696 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28701 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28707 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28765 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28772 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28774 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28794 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28795 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28796 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28801 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28802 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28848 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28863 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28867 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28873 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28879 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28925 | 1 | — | 0450-conversion.js |
| fuelFrom | 28926 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28929 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28948 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28950 | 5 | — | 0460-statistics-1.js |
| statNum | 28956 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28971 | 5 | — | 0460-statistics-1.js |
| statVal | 28980 | 4 | — | 0460-statistics-1.js |
| statPlain | 28992 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29003 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29015 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29027 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29040 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29047 | 4 | — | 0460-statistics-1.js |
| statMedian | 29057 | 1 | — | 0460-statistics-1.js |
| statSum | 29061 | 5 | — | 0460-statistics-1.js |
| statOne | 29067 | 17 | — | 0460-statistics-1.js |
| allSame | 29087 | 1 | — | 0460-statistics-1.js |
| statLine | 29090 | 17 | — | 0460-statistics-1.js |
| statR2 | 29109 | 10 | — | 0460-statistics-1.js |
| statModels | 29120 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29239 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29249 | 14 | — | 0460-statistics-1.js |
| slipKey | 29291 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29293 | 155 | — | 0460-statistics-1.js |
| importDecode | 29463 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29480 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29501 | 7 | — | 0460-statistics-1.js |
| importParse | 29509 | 33 | — | 0460-statistics-1.js |
| importFailText | 29542 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29553 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29568 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29643 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29667 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29673 | 2 | — | 0460-statistics-1.js |
| noteWord | 29677 | 1 | — | 0460-statistics-1.js |
| noteUses | 29679 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29693 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30364 | 9 | — | 0460-statistics-1.js |
| DISTS | 30374 | 7 | — | 0460-statistics-1.js |
| distCheck | 30383 | 7 | — | 0460-statistics-1.js |
| distPdf | 30391 | 14 | — | 0460-statistics-1.js |
| distMoments | 30426 | 7 | — | 0470-statistics-2.js |
| distRange | 30433 | 8 | — | 0470-statistics-2.js |
| distExpr | 30447 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30464 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30507 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30535 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30551 | 8 | — | 0470-statistics-2.js |
| tickNum | 30559 | 1 | — | 0470-statistics-2.js |
| binStep | 30563 | 10 | — | 0470-statistics-2.js |
| statPoly | 30574 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30595 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30597 | 1 | — | 0470-statistics-2.js |
| statsNow | 30603 | 1 | — | 0470-statistics-2.js |
| statsWith | 30610 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30622 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30645 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30659 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31397 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31784 | 1 | — | 0480-tools-1.js |
| toolMatches | 31785 | 6 | — | 0480-tools-1.js |
| toolTexts | 31796 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31809 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31818 | 4 | — | 0480-tools-1.js |
| toolMoment | 31827 | 1 | — | 0480-tools-1.js |
| toolCopy | 31828 | 1 | — | 0480-tools-1.js |
| toolKeep | 31829 | 1 | — | 0480-tools-1.js |
| toolMemo | 31831 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31832 | 1 | — | 0480-tools-1.js |
| itApi | 31833 | 8 | — | 0480-tools-1.js |
| loadCAD | 31842 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31848 | 4 | — | 0480-tools-1.js |
| cadApi | 31852 | 12 | — | 0480-tools-1.js |
| openCAD | 31864 | 4 | — | 0480-tools-1.js |
| pickCad | 31870 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31895 | 8 | — | 0480-tools-1.js |
| cadArrived | 31903 | 26 | — | 0480-tools-1.js |
| loadAR | 31930 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31933 | 4 | — | 0480-tools-1.js |
| arApi | 31939 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31946 | 3 | — | 0480-tools-1.js |
| loadTech | 31952 | 4 | — | 0480-tools-1.js |
| jsonOf | 31956 | 1 | — | 0480-tools-1.js |
| techApi | 31957 | 23 | — | 0480-tools-1.js |
| openTech | 31980 | 3 | — | 0480-tools-1.js |
| addToolLine | 31985 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31999 | 1 | — | 0480-tools-1.js |
| itKindOf | 32004 | 15 | — | 0480-tools-1.js |
| itWork | 32019 | 4 | — | 0480-tools-1.js |
| itPreview | 32024 | 8 | — | 0480-tools-1.js |
| itCommit | 32033 | 8 | — | 0480-tools-1.js |
| updateItBand | 32044 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32060 | 3 | — | 0480-tools-1.js |
| useTool | 32063 | 11 | — | 0480-tools-1.js |
| toolRow | 32074 | 5 | — | 0480-tools-1.js |
| openTools | 32079 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32145 | 2 | — | 0480-tools-1.js |
| PV | 32148 | 23 | — | 0480-tools-1.js |
| PHYS | 32173 | 144 | — | 0480-tools-1.js |
| sigDigits | 32318 | 8 | — | 0480-tools-1.js |
| sigRound | 32328 | 13 | — | 0480-tools-1.js |
| unitShow | 32342 | 1 | — | 0480-tools-1.js |
| supNum | 32343 | 1 | — | 0480-tools-1.js |
| unitDim | 32346 | 8 | — | 0480-tools-1.js |
| physValue | 32356 | 14 | — | 0480-tools-1.js |
| physParse | 32371 | 6 | — | 0480-tools-1.js |
| physSolve | 32378 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32419 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32620 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32621 | 1 | — | 0480-tools-1.js |
| prRng | 32624 | 5 | — | 0480-tools-1.js |
| prGcd | 32629 | 1 | — | 0480-tools-1.js |
| prQ | 32630 | 1 | — | 0480-tools-1.js |
| prQtext | 32631 | 1 | — | 0480-tools-1.js |
| prPoly | 32634 | 9 | — | 0480-tools-1.js |
| prMake | 32644 | 75 | — | 0480-tools-1.js |
| prSteps | 32720 | 1 | — | 0480-tools-1.js |
| prAsk | 32721 | 6 | — | 0480-tools-1.js |
| prAnswer | 32728 | 8 | — | 0480-tools-1.js |
| prParts | 32737 | 7 | — | 0480-tools-1.js |
| prJudge | 32745 | 23 | — | 0480-tools-1.js |
| prHint | 32769 | 11 | — | 0480-tools-1.js |
| prRedo | 32780 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32781 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32782 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32786 | 2 | — | 0480-tools-1.js |
| prIsIT | 32788 | 1 | — | 0480-tools-1.js |
| prSub | 32789 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32790 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32791 | 76 | — | 0480-tools-1.js |
| prAskIT | 32867 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32893 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32905 | 18 | — | 0480-tools-1.js |
| prHintIT | 32924 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32952 | 32 | — | 0480-tools-1.js |
| itGoName | 33100 | 6 | — | 0490-tools-2.js |
| itGo | 33106 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33111 | 23 | — | 0490-tools-2.js |
| openITIndex | 33134 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33148 | 13 | — | 0490-tools-2.js |
| prPrint | 33161 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33171 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33281 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33365 | 1 | — | 0490-tools-2.js |
| cardOf | 33374 | 1 | — | 0490-tools-2.js |
| levelName | 33375 | 1 | — | 0490-tools-2.js |
| openLearn | 33376 | 30 | — | 0490-tools-2.js |
| cardGraph | 33407 | 34 | — | 0490-tools-2.js |
| cardExample | 33445 | 18 | — | 0490-tools-2.js |
| cardSection | 33463 | 1 | — | 0490-tools-2.js |
| symLearned | 33480 | 1 | — | 0490-tools-2.js |
| symDictInto | 33481 | 26 | — | 0490-tools-2.js |
| symExample | 33511 | 7 | — | 0490-tools-2.js |
| symSlider | 33519 | 25 | — | 0490-tools-2.js |
| openSymCard | 33545 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33572 | 33 | — | 0490-tools-2.js |
| openCard | 33606 | 34 | — | 0490-tools-2.js |
| autoArgs | 33641 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33651 | 27 | — | 0490-tools-2.js |
| keyWhere | 33682 | 8 | — | 0490-tools-2.js |
| howShown | 33690 | 1 | — | 0490-tools-2.js |
| howGo | 33691 | 1 | — | 0490-tools-2.js |
| howRow | 33692 | 9 | — | 0490-tools-2.js |
| cardForLine | 33702 | 24 | — | 0490-tools-2.js |
| cardKeys | 33727 | 1 | — | 0490-tools-2.js |
| cardHow | 33732 | 7 | — | 0490-tools-2.js |
| lsE | 33740 | 1 | — | 0490-tools-2.js |
| lsS | 33741 | 1 | — | 0490-tools-2.js |
| ownText | 33743 | 1 | — | 0490-tools-2.js |
| lessonFill | 33754 | 10 | — | 0490-tools-2.js |
| prHow | 33766 | 1 | — | 0490-tools-2.js |
| unitSheet | 33769 | 10 | — | 0490-tools-2.js |
| newestLine | 33782 | 1 | — | 0490-tools-2.js |
| openToolId | 33783 | 1 | — | 0490-tools-2.js |
| open3dTry | 33784 | 7 | — | 0490-tools-2.js |
| needLine | 33791 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33792 | 36 | — | 0490-tools-2.js |
| openAppCard | 33828 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33847 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33852 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33860 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33872 | 8 | — | 0500-lists.js |
| openLists | 33880 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33890 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33957 | 2 | — | 0510-result-actions.js |
| copyActs | 33959 | 1 | — | 0510-result-actions.js |
| valueSheet | 33960 | 6 | — | 0510-result-actions.js |
| resultSheet | 33974 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33987 | 7 | — | 0510-result-actions.js |
| keepResult | 34001 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34174 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34379 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34416 | 11 | — | 0520-settings.js |
| fitBar | 34433 | 8 | — | 0520-settings.js |
| fitEntry | 34451 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34467 | 10 | — | 0520-settings.js |
| precisionSheet | 34478 | 14 | — | 0520-settings.js |
| cycle | 34492 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34518 | 5 | — | 0530-about.js |
| shareApp | 34524 | 6 | — | 0530-about.js |
| sendFeedback | 34532 | 9 | — | 0530-about.js |
| openAbout | 34541 | 51 | — | 0530-about.js |
| loadLicenses | 34593 | 10 | — | 0530-about.js |
| openLicenses | 34603 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34633 | 1 | — | 0540-pro.js |
| proPrompt | 34639 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34676 | 5 | — | 0540-pro.js |
| openTerms | 34684 | 1 | — | 0540-pro.js |
| cautionLine | 34690 | 4 | — | 0540-pro.js |
| joinSentences | 34695 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34700 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34712 | 1 | — | 0540-pro.js |
| PRO_LINE | 34714 | 24 | — | 0540-pro.js |
| PRO_INFO | 34739 | 32 | — | 0540-pro.js |
| proFeatures | 34775 | 7 | — | 0540-pro.js |
| proIco | 34805 | 6 | — | 0540-pro.js |
| freeFeatures | 34812 | 6 | — | 0540-pro.js |
| openPro | 34818 | 7 | — | 0540-pro.js |
| proStrip | 34829 | 18 | — | 0540-pro.js |
| fillPro | 34847 | 78 | — | 0540-pro.js |
| buyPro | 34925 | 4 | — | 0540-pro.js |
| restorePro | 34929 | 5 | — | 0540-pro.js |
| proChanged | 34935 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34951 | 30 | — | 0550-export.js |
| plainNumber | 34986 | 4 | — | 0550-export.js |
| clearHistImport | 34998 | 4 | histImport | 0550-export.js |
| importHistory | 35002 | 6 | histImport | 0550-export.js |
| csvContext | 35023 | 6 | — | 0550-export.js |
| readContext | 35029 | 13 | — | 0550-export.js |
| mapSnapshot | 35042 | 1 | — | 0550-export.js |
| fitFormOk | 35047 | 1 | — | 0550-export.js |
| histArith | 35053 | 28 | — | 0550-export.js |
| histValueOk | 35081 | 1 | — | 0550-export.js |
| histDec | 35089 | 1 | — | 0550-export.js |
| histKindCell | 35097 | 1 | — | 0550-export.js |
| histValueCell | 35104 | 1 | — | 0550-export.js |
| histSolFits | 35107 | 9 | — | 0550-export.js |
| histValueFits | 35119 | 21 | — | 0550-export.js |
| histToolFromFile | 35144 | 15 | — | 0550-export.js |
| histKeyExpr | 35160 | 1 | — | 0550-export.js |
| histFromComma | 35162 | 7 | — | 0550-export.js |
| histFromFile | 35173 | 6 | — | 0550-export.js |
| histExprFromFile | 35182 | 4 | — | 0550-export.js |
| histMinute | 35188 | 1 | — | 0550-export.js |
| histFileSame | 35201 | 23 | — | 0550-export.js |
| histAnswerKey | 35227 | 6 | — | 0550-export.js |
| histSameLine | 35236 | 2 | — | 0550-export.js |
| renumberRead | 35242 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35257 | 6 | — | 0550-export.js |
| parseHistoryFile | 35264 | 91 | — | 0550-export.js |
| histCsvKey | 35380 | 1 | — | 0550-export.js |
| readHistoryFile | 35389 | 85 | histPinned | 0550-export.js |
| historyFileText | 35478 | 1 | — | 0550-export.js |
| exportHistory | 35481 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35512 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35517 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35525 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35535 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35541 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35550 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35568 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35598 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35621 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35628 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35663 | 7 | — | 0570-back-pause.js |
| resetKeys | 35674 | 5 | — | 0570-back-pause.js |
| resetSheet | 35679 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35704 | 12 | — | 0570-back-pause.js |
| undoReady | 35718 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35722 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35724 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35727 | 7 | — | 0570-back-pause.js |
| resetAll | 35734 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35764 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35773 | 23 | — | 0570-back-pause.js |
| defsOf | 35796 | 1 | — | 0570-back-pause.js |
| namesGone | 35798 | 10 | — | 0570-back-pause.js |
| putBackLater | 35811 | 7 | — | 0570-back-pause.js |
| lostSheet | 35820 | 10 | — | 0570-back-pause.js |
| resetUndo | 35830 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35891 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35900 | 4 | — | 0570-back-pause.js |
| plainObj | 35904 | 1 | — | 0570-back-pause.js |
| keptInner | 35906 | 1 | — | 0570-back-pause.js |
| nameOk | 35908 | 1 | — | 0570-back-pause.js |
| textOk | 35909 | 1 | — | 0570-back-pause.js |
| defVarOk | 35910 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35911 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35914 | 2 | — | 0570-back-pause.js |
| backupValue | 35917 | 57 | — | 0570-back-pause.js |
| backupCheck | 35977 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36026 | 4 | — | 0570-back-pause.js |
| utf8Size | 36051 | 10 | — | 0570-back-pause.js |
| megabytes | 36061 | 1 | — | 0570-back-pause.js |
| groupedInt | 36062 | 1 | — | 0570-back-pause.js |
| backupOver | 36064 | 35 | — | 0570-back-pause.js |
| backupData | 36100 | 24 | — | 0570-back-pause.js |
| backupExport | 36124 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36161 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36175 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36193 | 13 | — | 0570-back-pause.js |
| backupArrived | 36207 | 7 | — | 0570-back-pause.js |
| backupSheet | 36215 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36245 | 1 | — | 0570-back-pause.js |
| defineEach | 36247 | 12 | — | 0570-back-pause.js |
| backupApply | 36259 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36310 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36311 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36344 | 3 | — | 0580-boot.js |
| activeSkin | 36347 | 1 | — | 0580-boot.js |
| skinFace | 36349 | 6 | — | 0580-boot.js |
| openSettingAt | 36356 | 8 | — | 0580-boot.js |
| openThemes | 36365 | 5 | — | 0580-boot.js |
| closeSkinTip | 36375 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36376 | 21 | skinTip | 0580-boot.js |
| tellBars | 36400 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36410 | 7 | — | 0580-boot.js |
| addKeyHint | 36418 | 4 | — | 0580-boot.js |
| syncKeyHints | 36422 | 6 | — | 0580-boot.js |
| fitKeyHints | 36430 | 13 | — | 0580-boot.js |
| applyTheme | 36444 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36475 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36499 | 20 | — | 0580-boot.js |
| chooseLanguage | 36522 | 5 | — | 0580-boot.js |
| langAutoLabel | 36528 | 5 | — | 0580-boot.js |
| langAutoNote | 36533 | 1 | — | 0580-boot.js |
| setLanguage | 36534 | 25 | — | 0580-boot.js |
| boot | 36583 | 28 | — | 0580-boot.js |
| startupMark | 36616 | 8 | — | 0580-boot.js |
| startEngine | 36624 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
